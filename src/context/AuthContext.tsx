import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore';
import { auth, db, getSecondaryAuth, handleFirestoreError, OperationType } from '../firebase/config';

interface AddAdminInput {
  email: string;
  displayName?: string;
  role: string;
  password?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAdmin: boolean;
  adminCheckLoading: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, pass: string) => Promise<void>;
  logout: () => Promise<void>;
  addAdditionalAdmin: (input: AddAdminInput) => Promise<void>;
  removeAdditionalAdmin: (email: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Primary authorized admin email
export const AUTHORIZED_ADMIN_EMAIL = 'jhansipenkey@gmail.com';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminCheckLoading, setAdminCheckLoading] = useState<boolean>(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        setAdminCheckLoading(true);
        try {
          const normalizedEmail = currentUser.email?.trim().toLowerCase() || '';
          const isMasterEmail =
            normalizedEmail === AUTHORIZED_ADMIN_EMAIL.toLowerCase() &&
            currentUser.emailVerified;

          // 1. Check firestore admins/{uid} document
          let adminDocExists = false;
          try {
            const adminDocRef = doc(db, 'admins', currentUser.uid);
            const docSnap = await getDoc(adminDocRef);
            adminDocExists = docSnap.exists();
          } catch {
            // May not exist yet or user lacks permission
          }

          // 2. Check firestore authorized_admins/{email} whitelist if email is verified
          let isWhitelistedEmail = false;
          if (!adminDocExists && normalizedEmail && currentUser.emailVerified) {
            try {
              const whitelistRef = doc(db, 'authorized_admins', normalizedEmail);
              const whitelistSnap = await getDoc(whitelistRef);
              isWhitelistedEmail = whitelistSnap.exists();
            } catch {
              // Not whitelisted
            }
          }

          if (isMasterEmail || adminDocExists || isWhitelistedEmail) {
            setIsAdmin(true);
            // Ensure /admins/{uid} exists for fast rule verification
            if (!adminDocExists && currentUser.email) {
              try {
                await setDoc(doc(db, 'admins', currentUser.uid), {
                  email: normalizedEmail,
                  role: isMasterEmail ? 'Primary Administrator' : 'Administrator',
                  createdAt: new Date().toISOString(),
                });
              } catch (e) {
                console.warn('Could not sync admin uid doc:', e);
              }
            }
          } else {
            setIsAdmin(false);
          }
        } catch (err) {
          console.error('Error checking admin status:', err);
          setIsAdmin(false);
        } finally {
          setAdminCheckLoading(false);
        }
      } else {
        setIsAdmin(false);
        setAdminCheckLoading(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  };

  const loginWithEmail = async (email: string, pass: string) => {
    await signInWithEmailAndPassword(auth, email.trim(), pass);
  };

  const logout = async () => {
    await signOut(auth);
    setIsAdmin(false);
  };

  const addAdditionalAdmin = async ({ email, displayName, role, password }: AddAdminInput) => {
    if (!user || !isAdmin) {
      throw new Error('Only an active administrator can add another admin login.');
    }

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }

    let createdUid: string | null = null;

    // If a password was provided, provision an Email/Password account using a secondary auth instance
    // so the current administrator remains signed in.
    if (password && password.trim().length > 0) {
      if (password.trim().length < 6) {
        throw new Error('Password must be at least 6 characters.');
      }
      const secondaryAuth = getSecondaryAuth();
      try {
        const cred = await createUserWithEmailAndPassword(
          secondaryAuth,
          normalizedEmail,
          password.trim()
        );
        createdUid = cred.user.uid;
      } finally {
        await signOut(secondaryAuth).catch(() => {});
      }
    }

    // Write to authorized_admins/{email}
    try {
      await setDoc(doc(db, 'authorized_admins', normalizedEmail), {
        email: normalizedEmail,
        displayName: displayName?.trim() || '',
        role: role.trim() || 'Co-Administrator',
        loginMethod: password ? 'Both' : 'Google',
        addedBy: user.email || AUTHORIZED_ADMIN_EMAIL,
        createdAt: new Date().toISOString(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `authorized_admins/${normalizedEmail}`);
    }

    // Also register /admins/{uid} immediately if we created an Email/Password account
    if (createdUid) {
      try {
        await setDoc(doc(db, 'admins', createdUid), {
          email: normalizedEmail,
          role: role.trim() || 'Co-Administrator',
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `admins/${createdUid}`);
      }
    }
  };

  const removeAdditionalAdmin = async (email: string) => {
    if (!user || !isAdmin) {
      throw new Error('Only an active administrator can remove an admin.');
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (normalizedEmail === AUTHORIZED_ADMIN_EMAIL.toLowerCase()) {
      throw new Error('The primary administrator cannot be removed.');
    }
    try {
      await deleteDoc(doc(db, 'authorized_admins', normalizedEmail));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `authorized_admins/${normalizedEmail}`);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAdmin,
        adminCheckLoading,
        loginWithGoogle,
        loginWithEmail,
        logout,
        addAdditionalAdmin,
        removeAdditionalAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
