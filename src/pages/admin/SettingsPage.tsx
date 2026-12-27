import React, { useState, useEffect } from 'react';
import {
  Save,
  Check,
  ShieldCheck,
  Building,
  Phone,
  Mail,
  MapPin,
  Clock,
  Database,
  Instagram,
  UserPlus,
  Trash2,
  User,
  Lock,
  AlertCircle,
  Compass,
  Plus,
  Image as ImageIcon,
  Link as LinkIcon,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Film
} from 'lucide-react';
import { AdminSettings, AuthorizedAdmin, InstagramPhotoItem } from '../../types/mango';
import { useAuth, AUTHORIZED_ADMIN_EMAIL } from '../../context/AuthContext';
import { subscribeAuthorizedAdmins } from '../../services/mangoService';
import { ImageUploadModal } from '../../components/common/ImageUploadModal';
import { parseInstagramPostUrl } from '../../utils/instagram';

interface SettingsPageProps {
  settings: AdminSettings | null;
  onSaveSettings: (settings: Partial<AdminSettings>) => Promise<void>;
  onSeedData: () => Promise<number>;
  seeding: boolean;
  varietiesCount: number;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  settings,
  onSaveSettings,
  onSeedData,
  seeding,
  varietiesCount,
}) => {
  const { user, isAdmin, addAdditionalAdmin, removeAdditionalAdmin } = useAuth();

  // Orchard Identity & Location
  const [websiteName, setWebsiteName] = useState(settings?.websiteName || 'Park Mango');
  const [tagline, setTagline] = useState(
    settings?.tagline && settings.tagline !== 'Orchard & Living Heritage Mango Varieties'
      ? settings.tagline
      : 'Horticulture Hub · Around 60 Mango Varieties · Vadisaleru, Rangampeta'
  );
  const [address, setAddress] = useState(
    settings?.contactDetails?.address &&
      !settings.contactDetails.address.includes('120 Sun Valley Grove')
      ? settings.contactDetails.address
      : 'ADB Rd, near Rupai Ganapathi Temple, Vadisaleru, Rangampeta, Andhra Pradesh 533294'
  );
  const [phone, setPhone] = useState(
    settings?.contactDetails?.phone && settings.contactDetails.phone !== '+1 (555) 349-6264'
      ? settings.contactDetails.phone
      : '+91 94411 19632'
  );
  const [email, setEmail] = useState(settings?.contactDetails?.email || 'info@parkmango.org');
  const [visitingHours, setVisitingHours] = useState(
    settings?.contactDetails?.visitingHours &&
      !settings.contactDetails.visitingHours.includes('Tuesday – Sunday')
      ? settings.contactDetails.visitingHours
      : 'Daily, 6:00 AM – 8:00 PM'
  );
  const [coordinates, setCoordinates] = useState(
    settings?.contactDetails?.coordinates &&
      !settings.contactDetails.coordinates.includes('18°58\'42"N')
      ? settings.contactDetails.coordinates
      : 'Vadisaleru, Rangampeta · East Godavari, AP'
  );
  const [googleMapsUrl, setGoogleMapsUrl] = useState(
    settings?.contactDetails?.googleMapsUrl &&
      !settings.contactDetails.googleMapsUrl.includes('18.9783,73.2383')
      ? settings.contactDetails.googleMapsUrl
      : 'https://www.google.com/maps/search/?api=1&query=PARK+Mango+Farm+ADB+Rd+near+Rupai+Ganapathi+Temple+Vadisaleru+Rangampeta+Andhra+Pradesh+533294'
  );
  const [ratingSummary, setRatingSummary] = useState(
    settings?.contactDetails?.ratingSummary || '4.7/5 (29 reviews on Google Maps)'
  );
  const [farmingHighlights, setFarmingHighlights] = useState(
    settings?.contactDetails?.farmingHighlights ||
      'Features roughly 60 rare and specialty mango varieties grown with organic practices, alongside ultra-high-density cultivation.'
  );
  const [amenitiesSummary, setAmenitiesSummary] = useState(
    settings?.contactDetails?.amenitiesSummary ||
      'Free parking (garage, lot, and street parking), gender-neutral restroom, pet-friendly access (dogs allowed inside), women-owned, and LGBTQ+ friendly.'
  );
  const [justdialUrl, setJustdialUrl] = useState(
    settings?.contactDetails?.justdialUrl ||
      'https://www.google.com/search?q=PARK+Mango+Farm+Vadisaleru+Justdial+reviews'
  );

  // Instagram section settings
  const [instagramHandle, setInstagramHandle] = useState(
    settings?.socialLinks?.instagramHandle &&
      settings.socialLinks.instagramHandle !== '@parkmango_orchard'
      ? settings.socialLinks.instagramHandle
      : '@park_mangoes'
  );
  const [instagramUrl, setInstagramUrl] = useState(
    settings?.socialLinks?.instagram &&
      settings.socialLinks.instagram !== 'https://instagram.com/parkmango_orchard'
      ? settings.socialLinks.instagram
      : 'https://www.instagram.com/park_mangoes/'
  );
  const [instagramBio, setInstagramBio] = useState(
    settings?.socialLinks?.instagramBio ||
      'Daily harvest stories, sun-ripened heirloom mangoes, and orchard life straight from @park_mangoes.'
  );
  const [instagramPostUrls, setInstagramPostUrls] = useState<string[]>(
    settings?.socialLinks?.instagramPostUrls || []
  );
  const [newPostUrl, setNewPostUrl] = useState('');
  const [postUrlError, setPostUrlError] = useState<string | null>(null);
  const [instagramPhotos, setInstagramPhotos] = useState<InstagramPhotoItem[]>(
    settings?.socialLinks?.instagramPhotos || []
  );
  const [isIgPhotoModalOpen, setIsIgPhotoModalOpen] = useState(false);
  const [newVideoUrl, setNewVideoUrl] = useState('');
  const [newVideoCaption, setNewVideoCaption] = useState('');
  const [videoUrlError, setVideoUrlError] = useState<string | null>(null);

  useEffect(() => {
    if (!settings) return;
    if (settings.socialLinks?.instagramPostUrls) {
      setInstagramPostUrls(settings.socialLinks.instagramPostUrls);
    }
    if (settings.socialLinks?.instagramPhotos) {
      setInstagramPhotos(settings.socialLinks.instagramPhotos);
    }
  }, [settings]);

  // Profile section settings
  const [curatorName, setCuratorName] = useState(
    settings?.profileInfo?.curatorName &&
      settings.profileInfo.curatorName !== 'Park Mango Orchard Sanctuary'
      ? settings.profileInfo.curatorName
      : 'PARK Mango Farm'
  );
  const [curatorTitle, setCuratorTitle] = useState(
    settings?.profileInfo?.curatorTitle &&
      settings.profileInfo.curatorTitle !== 'Heritage Mango Conservatory'
      ? settings.profileInfo.curatorTitle
      : 'Horticulture Hub · Vadisaleru, Rangampeta'
  );
  const [curatorBio, setCuratorBio] = useState(
    settings?.profileInfo?.curatorBio &&
      !settings.profileInfo.curatorBio.includes('Stewarding rare tropical')
      ? settings.profileInfo.curatorBio
      : 'A horticulture hub in Vadisaleru, Rangampeta (East Godavari district, Andhra Pradesh), known for growing around 60 rare and specialty mango varieties with organic practices and ultra-high-density cultivation.'
  );
  const [establishedYear, setEstablishedYear] = useState(
    settings?.profileInfo?.establishedYear || '1998'
  );

  // Additional Admin Login management state
  const [authorizedAdmins, setAuthorizedAdmins] = useState<AuthorizedAdmin[]>([]);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminName, setNewAdminName] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('Co-Administrator');
  const [newAdminLoginType, setNewAdminLoginType] = useState<'google' | 'password'>('google');
  const [newAdminPassword, setNewAdminPassword] = useState('');
  const [addingAdmin, setAddingAdmin] = useState(false);
  const [adminActionMsg, setAdminActionMsg] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [seedSuccessMsg, setSeedSuccessMsg] = useState<string | null>(null);

  // Load additional admins list
  useEffect(() => {
    if (!isAdmin) return;
    const unsub = subscribeAuthorizedAdmins((list) => {
      setAuthorizedAdmins(list);
    });
    return () => unsub();
  }, [isAdmin]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSaveSettings({
        websiteName,
        tagline,
        contactDetails: {
          address,
          phone,
          email,
          visitingHours,
          coordinates,
          googleMapsUrl,
          ratingSummary,
          farmingHighlights,
          amenitiesSummary,
          justdialUrl,
        },
        socialLinks: {
          ...settings?.socialLinks,
          instagram: instagramUrl,
          instagramHandle,
          instagramBio,
          instagramPostUrls: instagramPostUrls.slice(0, 12),
          instagramPhotos: instagramPhotos.slice(0, 12),
        },
        profileInfo: {
          curatorName,
          curatorTitle,
          curatorBio,
          establishedYear,
        },
      });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (e) {
      console.error('Failed to save settings:', e);
    } finally {
      setSaving(false);
    }
  };

  const handleAddInstagramPostUrl = () => {
    setPostUrlError(null);
    const parsed = parseInstagramPostUrl(newPostUrl);
    if (!parsed) {
      setPostUrlError('Enter a valid Instagram Post or Reel link (e.g. https://www.instagram.com/p/SHORTCODE/ or /reel/SHORTCODE/).');
      return;
    }
    if (instagramPostUrls.includes(parsed.permalink)) {
      setPostUrlError('This Instagram post or reel link is already added.');
      return;
    }
    if (instagramPostUrls.length >= 12) {
      setPostUrlError('Maximum of 12 live Instagram post & reel embeds reached.');
      return;
    }
    setInstagramPostUrls((prev) => [...prev, parsed.permalink]);
    setNewPostUrl('');
  };

  const handleRemoveInstagramPostUrl = (urlToRemove: string) => {
    setInstagramPostUrls((prev) => prev.filter((u) => u !== urlToRemove));
  };

  const handleAddInstagramPhoto = (imageUrl: string) => {
    if (instagramPhotos.length >= 12) return;
    const newItem: InstagramPhotoItem = {
      id: `ig-${Date.now()}`,
      mediaType: 'image',
      imageUrl,
      caption: 'Fresh from @park_mangoes orchard',
      postUrl: instagramUrl || 'https://www.instagram.com/park_mangoes/',
    };
    setInstagramPhotos((prev) => [...prev, newItem]);
  };

  const handleAddInstagramVideo = () => {
    setVideoUrlError(null);
    const trimmed = newVideoUrl.trim();
    if (!trimmed) {
      setVideoUrlError('Enter a direct video URL (.mp4 / .webm) or paste an Instagram Reel link above.');
      return;
    }
    if (instagramPhotos.length >= 12) {
      setVideoUrlError('Maximum of 12 gallery photos & videos reached.');
      return;
    }
    const newItem: InstagramPhotoItem = {
      id: `ig-vid-${Date.now()}`,
      mediaType: 'video',
      videoUrl: trimmed,
      imageUrl: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=900&auto=format&fit=crop',
      caption: newVideoCaption.trim() || 'Orchard Reel from @park_mangoes',
      postUrl: instagramUrl || 'https://www.instagram.com/park_mangoes/',
    };
    setInstagramPhotos((prev) => [...prev, newItem]);
    setNewVideoUrl('');
    setNewVideoCaption('');
  };

  const handleUpdateInstagramPhoto = (id: string, patch: Partial<InstagramPhotoItem>) => {
    setInstagramPhotos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...patch } : item))
    );
  };

  const handleMoveInstagramPhoto = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= instagramPhotos.length) return;
    const next = [...instagramPhotos];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setInstagramPhotos(next);
  };

  const handleRemoveInstagramPhoto = (id: string) => {
    setInstagramPhotos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAdminActionMsg(null);
    setAddingAdmin(true);
    try {
      await addAdditionalAdmin({
        email: newAdminEmail,
        displayName: newAdminName,
        role: newAdminRole,
        password: newAdminLoginType === 'password' ? newAdminPassword : undefined,
      });
      setAdminActionMsg({
        type: 'success',
        text: `Added ${newAdminEmail.trim().toLowerCase()} as an authorized admin login.`,
      });
      setNewAdminEmail('');
      setNewAdminName('');
      setNewAdminPassword('');
    } catch (err: any) {
      setAdminActionMsg({
        type: 'error',
        text: err?.message || 'Could not add administrator login.',
      });
    } finally {
      setAddingAdmin(false);
    }
  };

  const handleRemoveAdmin = async (emailToRemove: string) => {
    setAdminActionMsg(null);
    try {
      await removeAdditionalAdmin(emailToRemove);
      setAdminActionMsg({
        type: 'success',
        text: `Removed ${emailToRemove} from authorized admins.`,
      });
    } catch (err: any) {
      setAdminActionMsg({
        type: 'error',
        text: err?.message || 'Failed to remove administrator.',
      });
    }
  };

  const handleTriggerSeed = async () => {
    try {
      const count = await onSeedData();
      setSeedSuccessMsg(`Successfully populated ${count} authentic heirloom mango cultivars!`);
      setTimeout(() => setSeedSuccessMsg(null), 5000);
    } catch (e: any) {
      console.error('Failed to seed:', e);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      {/* Top Header */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-[#0f2e22]">
          Settings, Location, Instagram &amp; Admin Access
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Manage single-page Location &amp; Instagram sections, Orchard Profile, and add additional admin login options.
        </p>
      </div>

      {/* Add Another Admin Login & Access Control */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
        <div className="border-b border-stone-100 pb-3 flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-700" />
              <span>Admin Logins &amp; Additional Curators</span>
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Primary Master Admin: <strong>{AUTHORIZED_ADMIN_EMAIL}</strong>. Add extra Google or Email/Password admin logins below.
            </p>
          </div>
        </div>

        {/* Active Session Badge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
            <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
              Current Signed-In Admin
            </span>
            <div className="font-bold text-stone-900 text-sm truncate">{user?.email || 'None'}</div>
            <div className="font-mono text-stone-400 text-[11px] truncate">UID: {user?.uid || 'N/A'}</div>
          </div>

          <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-1">
            <span className="font-bold text-emerald-800 uppercase tracking-wider text-[10px]">
              Total Authorized Logins
            </span>
            <div className="font-bold text-emerald-950 text-sm flex items-center gap-1.5">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>{1 + authorizedAdmins.filter((a) => a.email !== AUTHORIZED_ADMIN_EMAIL).length} Active Admin Accounts</span>
            </div>
            <div className="text-emerald-700 text-[11px]">
              Hidden login available via Profile section
            </div>
          </div>
        </div>

        {/* List of Authorized Admins */}
        <div className="space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-stone-600">
            Authorized Admin Accounts
          </div>

          {/* Primary Master Row */}
          <div className="p-3.5 rounded-2xl bg-emerald-50/50 border border-emerald-200/80 flex items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <div className="font-bold text-stone-900">{AUTHORIZED_ADMIN_EMAIL}</div>
                <div className="text-[11px] text-emerald-800 font-medium">
                  Primary Master Admin &bull; Google Sign-In
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[10px] font-bold uppercase">
              Primary
            </span>
          </div>

          {/* Added Co-Admins */}
          {authorizedAdmins
            .filter((a) => a.email.toLowerCase() !== AUTHORIZED_ADMIN_EMAIL.toLowerCase())
            .map((adm) => (
              <div
                key={adm.email}
                className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900">
                      {adm.displayName ? `${adm.displayName} (${adm.email})` : adm.email}
                    </div>
                    <div className="text-[11px] text-stone-500">
                      {adm.role} &bull; Login Option: {adm.loginMethod || 'Google'}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveAdmin(adm.email)}
                  className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  title="Revoke admin access"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
        </div>

        {/* Add Another Admin Login Form */}
        <form
          onSubmit={handleAddAdmin}
          className="p-5 rounded-2xl bg-stone-50/90 border border-stone-200 space-y-4"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-[#0f2e22]">
            <UserPlus className="w-4 h-4 text-amber-600" />
            <span>Add Another Admin Login Option</span>
          </div>

          {adminActionMsg && (
            <div
              className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                adminActionMsg.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-700 border border-rose-200'
              }`}
            >
              {adminActionMsg.type === 'success' ? (
                <Check className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{adminActionMsg.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">
                Admin Email *
              </label>
              <input
                type="email"
                required
                value={newAdminEmail}
                onChange={(e) => setNewAdminEmail(e.target.value)}
                placeholder="coadmin@gmail.com"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">
                Name (Optional)
              </label>
              <input
                type="text"
                value={newAdminName}
                onChange={(e) => setNewAdminName(e.target.value)}
                placeholder="Orchard Manager"
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">
                Role
              </label>
              <select
                value={newAdminRole}
                onChange={(e) => setNewAdminRole(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="Co-Administrator">Co-Administrator</option>
                <option value="Orchard Curator">Orchard Curator</option>
                <option value="Content Editor">Content Editor</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">
                Login Method
              </label>
              <select
                value={newAdminLoginType}
                onChange={(e) => setNewAdminLoginType(e.target.value as 'google' | 'password')}
                className="w-full px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                <option value="google">Google Sign-In (Whitelist Email)</option>
                <option value="password">Create Email &amp; Password Login (+ Google)</option>
              </select>
            </div>

            {newAdminLoginType === 'password' && (
              <div>
                <label className="block text-[11px] font-bold uppercase text-stone-600 mb-1">
                  Assign Password (min 6 chars) *
                </label>
                <div className="relative">
                  <Lock className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Enter login password"
                    className="w-full pl-9 pr-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={addingAdmin}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>{addingAdmin ? 'Adding Admin...' : 'Add Admin Login'}</span>
            </button>
          </div>
        </form>
      </div>

      {/* Location, Instagram & Profile Settings Form */}
      <form onSubmit={handleSave} className="space-y-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h2 className="font-serif text-lg font-bold text-stone-900 flex items-center gap-2">
              <Building className="w-5 h-5 text-[#0f2e22]" />
              <span>Location, Instagram &amp; Profile Settings</span>
            </h2>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold transition-all disabled:opacity-50 cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-amber-400" />
                  <span>Saved Live!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 text-amber-400" />
                  <span>{saving ? 'Saving...' : 'Save All Settings'}</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Website Display Name
              </label>
              <input
                type="text"
                required
                value={websiteName}
                onChange={(e) => setWebsiteName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Site Tagline
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Location Subsection */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>Location Section Details</span>
            </h3>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Orchard Address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  GPS Coordinates Label
                </label>
                <div className="relative">
                  <Compass className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={coordinates}
                    onChange={(e) => setCoordinates(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Google Maps Link URL
                </label>
                <input
                  type="url"
                  value={googleMapsUrl}
                  onChange={(e) => setGoogleMapsUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Phone
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Public Contact Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Visiting Hours
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={visitingHours}
                    onChange={(e) => setVisitingHours(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Google Maps Rating
                </label>
                <input
                  type="text"
                  value={ratingSummary}
                  onChange={(e) => setRatingSummary(e.target.value)}
                  placeholder="4.7/5 (29 reviews on Google Maps)"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Varieties &amp; Farming Highlights
              </label>
              <textarea
                rows={2}
                value={farmingHighlights}
                onChange={(e) => setFarmingHighlights(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Amenities &amp; Policies
              </label>
              <textarea
                rows={2}
                value={amenitiesSummary}
                onChange={(e) => setAmenitiesSummary(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Justdial Listing / Reviews URL
              </label>
              <input
                type="url"
                value={justdialUrl}
                onChange={(e) => setJustdialUrl(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Instagram Subsection */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-700 flex items-center gap-1.5">
              <Instagram className="w-4 h-4" />
              <span>Instagram Section Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Instagram Handle
                </label>
                <input
                  type="text"
                  value={instagramHandle}
                  onChange={(e) => setInstagramHandle(e.target.value)}
                  placeholder="@park_mangoes"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Instagram Profile URL
                </label>
                <input
                  type="url"
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/park_mangoes/"
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Instagram Bio Caption
              </label>
              <textarea
                rows={2}
                value={instagramBio}
                onChange={(e) => setInstagramBio(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            {/* Live Instagram Post / Reel Embeds */}
            <div className="p-4 rounded-2xl bg-rose-50/40 border border-rose-200/70 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                    <LinkIcon className="w-3.5 h-3.5 text-rose-600" />
                    <span>Live Instagram Post &amp; Reel Embeds (from @park_mangoes)</span>
                  </div>
                  <p className="text-[11px] text-stone-600 mt-0.5">
                    Paste any public post or reel link from instagram.com/park_mangoes to embed the live Instagram card directly on the page.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-rose-800 shrink-0">
                  {instagramPostUrls.length}/12 Posts &amp; Reels
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="url"
                  value={newPostUrl}
                  onChange={(e) => setNewPostUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddInstagramPostUrl();
                    }
                  }}
                  placeholder="https://www.instagram.com/p/SHORTCODE/ or /reel/SHORTCODE/"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
                <button
                  type="button"
                  onClick={handleAddInstagramPostUrl}
                  disabled={instagramPostUrls.length >= 12}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Post / Reel</span>
                </button>
              </div>

              {postUrlError && (
                <p className="text-[11px] font-semibold text-rose-700 bg-rose-100/70 px-3 py-2 rounded-xl">
                  {postUrlError}
                </p>
              )}

              {instagramPostUrls.length > 0 && (
                <div className="space-y-2 pt-1">
                  {instagramPostUrls.map((postLink) => (
                    <div
                      key={postLink}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-stone-200 text-xs"
                    >
                      <a
                        href={postLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-rose-700 hover:underline font-medium truncate flex items-center gap-1.5"
                      >
                        {postLink.includes('/reel/') ? (
                          <Film className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Instagram className="w-3.5 h-3.5 shrink-0" />
                        )}
                        <span className="truncate">{postLink}</span>
                        <ExternalLink className="w-3 h-3 shrink-0 opacity-60" />
                      </a>
                      <button
                        type="button"
                        onClick={() => handleRemoveInstagramPostUrl(postLink)}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                        title="Remove post embed"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Instagram Photos & Videos Gallery Manager */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                    <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                    <span>Instagram Photos &amp; Videos Grid ({instagramPhotos.length}/12)</span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Add photos or direct video links from @park_mangoes to showcase in the Instagram feed on your website.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={instagramPhotos.length >= 12}
                  onClick={() => setIsIgPhotoModalOpen(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f2e22] hover:bg-[#164433] disabled:opacity-50 text-white text-xs font-bold shadow-xs shrink-0 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-amber-400" />
                  <span>Add Photo</span>
                </button>
              </div>

              {/* Add Direct Video URL row */}
              <div className="p-3 rounded-xl bg-white border border-stone-200 space-y-2">
                <div className="text-[11px] font-bold text-stone-700 flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-amber-600" />
                  <span>Add Orchard Video Clip (Direct MP4/WebM URL)</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <input
                    type="url"
                    value={newVideoUrl}
                    onChange={(e) => setNewVideoUrl(e.target.value)}
                    placeholder="https://.../orchard-harvest.mp4"
                    className="sm:col-span-6 px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <input
                    type="text"
                    value={newVideoCaption}
                    onChange={(e) => setNewVideoCaption(e.target.value)}
                    placeholder="Video caption (optional)"
                    className="sm:col-span-4 px-3 py-2 rounded-lg bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                  <button
                    type="button"
                    disabled={instagramPhotos.length >= 12}
                    onClick={handleAddInstagramVideo}
                    className="sm:col-span-2 px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold cursor-pointer"
                  >
                    Add Video
                  </button>
                </div>
                {videoUrlError && (
                  <p className="text-[11px] font-semibold text-rose-600">{videoUrlError}</p>
                )}
              </div>

              {instagramPhotos.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-6 text-center text-xs text-stone-500">
                  No custom @park_mangoes photos or videos added yet. Click <strong>Add Photo</strong>, add a <strong>Video URL</strong>, or paste an Instagram Post/Reel link above, then save settings.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {instagramPhotos.map((item, idx) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-2xl border border-stone-200 overflow-hidden flex flex-col shadow-2xs"
                    >
                      <div className="relative aspect-square bg-stone-100">
                        {item.mediaType === 'video' && item.videoUrl ? (
                          <video
                            src={item.videoUrl}
                            poster={item.imageUrl}
                            controls
                            preload="metadata"
                            className="w-full h-full object-cover bg-black"
                          />
                        ) : (
                          <img
                            src={item.imageUrl}
                            alt={item.caption || 'Instagram photo'}
                            className="w-full h-full object-cover"
                          />
                        )}
                        <div className="absolute top-2 left-2">
                          <span className="px-2 py-0.5 rounded-full bg-black/65 text-white text-[10px] font-bold uppercase">
                            {item.mediaType === 'video' ? 'Video' : 'Photo'}
                          </span>
                        </div>
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => handleMoveInstagramPhoto(idx, -1)}
                            className="p-1.5 rounded-lg bg-black/60 text-white hover:bg-black/80 disabled:opacity-30 cursor-pointer"
                            title="Move left"
                          >
                            <ArrowLeft className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            disabled={idx === instagramPhotos.length - 1}
                            onClick={() => handleMoveInstagramPhoto(idx, 1)}
                            className="p-1.5 rounded-lg bg-black/60 text-white hover:bg-black/80 disabled:opacity-30 cursor-pointer"
                            title="Move right"
                          >
                            <ArrowRight className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveInstagramPhoto(item.id)}
                            className="p-1.5 rounded-lg bg-rose-600/90 text-white hover:bg-rose-700 cursor-pointer"
                            title="Delete item"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="p-3 space-y-2">
                        <input
                          type="text"
                          value={item.caption || ''}
                          onChange={(e) =>
                            handleUpdateInstagramPhoto(item.id, { caption: e.target.value })
                          }
                          placeholder="Caption..."
                          className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-[11px] focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                        <input
                          type="url"
                          value={item.postUrl || ''}
                          onChange={(e) =>
                            handleUpdateInstagramPhoto(item.id, { postUrl: e.target.value })
                          }
                          placeholder="Instagram post/reel URL (optional)"
                          className="w-full px-2.5 py-1.5 rounded-lg bg-stone-50 border border-stone-200 text-[11px] focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Profile Subsection */}
          <div className="pt-4 border-t border-stone-100 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span>Profile Section Details</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Profile Display Name
                </label>
                <input
                  type="text"
                  value={curatorName}
                  onChange={(e) => setCuratorName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Subtitle / Role
                </label>
                <input
                  type="text"
                  value={curatorTitle}
                  onChange={(e) => setCuratorTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                  Established Year
                </label>
                <input
                  type="text"
                  value={establishedYear}
                  onChange={(e) => setEstablishedYear(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Profile Bio
              </label>
              <textarea
                rows={2}
                value={curatorBio}
                onChange={(e) => setCuratorBio(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-stone-100 flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-sm transition-all disabled:opacity-50 cursor-pointer"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-4 h-4 text-amber-400" />
                  <span>Saved Live!</span>
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 text-amber-400" />
                  <span>{saving ? 'Saving...' : 'Save Instagram & Settings'}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      <ImageUploadModal
        isOpen={isIgPhotoModalOpen}
        onClose={() => setIsIgPhotoModalOpen(false)}
        onSelectImage={handleAddInstagramPhoto}
        title="Add @park_mangoes Instagram Photo"
      />

      {/* Database Seeder Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-4">
        <h2 className="font-serif text-lg font-bold text-stone-900 border-b border-stone-100 pb-3 flex items-center gap-2">
          <Database className="w-5 h-5 text-amber-600" />
          <span>Botanical Database Tools &amp; Starters</span>
        </h2>

        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="font-bold text-xs text-amber-950">
              Heirloom Cultivars Starter Pack
            </div>
            <p className="text-[11px] text-stone-600 leading-relaxed max-w-xl">
              Seed the live database with 8 authentic varieties (Alphonso, Kesar, Dasheri, Chaunsa, Langra, Banganapalli, Nam Dok Mai, Kent) including high-res photography, sensory notes, and custom sections.
            </p>
            <div className="text-[11px] text-stone-500">
              Current Varieties in Database: <strong>{varietiesCount}</strong>
            </div>
          </div>

          <button
            type="button"
            disabled={seeding}
            onClick={handleTriggerSeed}
            className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-xs shadow-md transition-all shrink-0 cursor-pointer"
          >
            {seeding ? 'Seeding Firestore...' : 'Seed 8 Heirloom Varieties'}
          </button>
        </div>

        {seedSuccessMsg && (
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>{seedSuccessMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};
