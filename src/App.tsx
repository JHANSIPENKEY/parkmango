import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { SinglePageShowcase } from './pages/public/SinglePageShowcase';
import { VarietyDetailPage } from './pages/public/VarietyDetailPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminLayout } from './pages/admin/AdminLayout';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { ManageVarietiesPage } from './pages/admin/ManageVarietiesPage';
import { VarietyFormPage } from './pages/admin/VarietyFormPage';
import { ImageGalleryPage } from './pages/admin/ImageGalleryPage';
import { WebsiteContentPage } from './pages/admin/WebsiteContentPage';
import { SettingsPage } from './pages/admin/SettingsPage';
import {
  subscribePublishedVarieties,
  subscribeAllVarieties,
  subscribeWebsiteContent,
  subscribeAdminSettings,
  saveVariety,
  toggleVarietyPublish,
  deleteVariety,
  saveWebsiteContent,
  saveAdminSettings,
  seedInitialVarieties,
} from './services/mangoService';
import { MangoVariety, WebsiteContent, AdminSettings } from './types/mango';

function MainApp() {
  const { user, isAdmin } = useAuth();

  // View state: single-page showcase ('home'), 'variety-detail', 'admin-dashboard', or 'admin-login'
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeSection, setActiveSection] = useState<string>('varieties-section');
  const [selectedVariety, setSelectedVariety] = useState<MangoVariety | null>(null);

  // Admin sub-tab
  const [adminTab, setAdminTab] = useState<string>('dashboard');
  const [editingVariety, setEditingVariety] = useState<MangoVariety | null>(null);

  // Data states
  const [publishedVarieties, setPublishedVarieties] = useState<MangoVariety[]>([]);
  const [allVarieties, setAllVarieties] = useState<MangoVariety[]>([]);
  const [contentMap, setContentMap] = useState<Record<string, WebsiteContent>>({});
  const [settings, setSettings] = useState<AdminSettings | null>(null);
  const [loadingVarieties, setLoadingVarieties] = useState(true);
  const [seeding, setSeeding] = useState(false);

  // Sync hash with view on initial load and hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (hash.startsWith('variety/')) {
        const slug = hash.replace('variety/', '');
        const list = isAdmin && allVarieties.length > 0 ? allVarieties : publishedVarieties;
        const found = list.find((v) => v.slug === slug || v.id === slug);
        if (found) {
          setSelectedVariety(found);
          setCurrentView('variety-detail');
        }
      } else if (hash === 'admin' || hash === 'admin-dashboard') {
        setCurrentView('admin-dashboard');
      } else if (hash === 'admin-login') {
        setCurrentView('admin-login');
      } else {
        setCurrentView('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [publishedVarieties, allVarieties, isAdmin]);

  // Subscribe to published varieties for the public single-page view
  useEffect(() => {
    const unsubPublished = subscribePublishedVarieties((varieties) => {
      setPublishedVarieties(varieties);
      setLoadingVarieties(false);
    });
    return () => unsubPublished();
  }, []);

  // Subscribe to all varieties (admin-only)
  useEffect(() => {
    if (!isAdmin) {
      setAllVarieties([]);
      return;
    }
    const unsubAll = subscribeAllVarieties((varieties) => {
      setAllVarieties(varieties);
    });
    return () => unsubAll();
  }, [isAdmin]);

  // Subscribe to website content
  useEffect(() => {
    const unsubContent = subscribeWebsiteContent((content) => {
      setContentMap(content);
    });
    return () => unsubContent();
  }, []);

  // Subscribe to admin settings
  useEffect(() => {
    const unsubSettings = subscribeAdminSettings((s) => {
      setSettings(s);
    });
    return () => unsubSettings();
  }, []);

  // Track active scroll section on single page
  useEffect(() => {
    if (currentView !== 'home') return;
    const sectionIds = [
      'varieties-section',
      'location-section',
      'instagram-section',
      'profile-section',
    ];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 180;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  const handleScrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (currentView !== 'home') {
      setCurrentView('home');
      window.location.hash = '';
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectVariety = (variety: MangoVariety) => {
    setSelectedVariety(variety);
    setCurrentView('variety-detail');
    window.location.hash = `variety/${variety.slug || variety.id}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToVarieties = () => {
    setSelectedVariety(null);
    setCurrentView('home');
    window.location.hash = '';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Admin action handlers
  const handleSaveVariety = async (
    varietyData: Omit<MangoVariety, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }
  ) => {
    await saveVariety(varietyData);
    setAdminTab('manage-varieties');
    setEditingVariety(null);
  };

  const handleTogglePublish = async (id: string, currentStatus: boolean) => {
    await toggleVarietyPublish(id, currentStatus);
  };

  const handleDeleteVariety = async (id: string) => {
    await deleteVariety(id);
  };

  const handleSaveContent = async (
    sectionName: string,
    content: { heading: string; description: string; imageUrl?: string }
  ) => {
    await saveWebsiteContent(sectionName, content);
  };

  const handleSaveSettings = async (newSettings: Partial<AdminSettings>) => {
    await saveAdminSettings(newSettings);
  };

  const handleTriggerSeed = async () => {
    setSeeding(true);
    try {
      const count = await seedInitialVarieties();
      return count;
    } finally {
      setSeeding(false);
    }
  };

  // Admin Console View
  if (currentView === 'admin-dashboard') {
    if (!user || !isAdmin) {
      return (
        <div className="min-h-screen flex flex-col bg-[#faf7f2]">
          <Navbar
            activeSection={activeSection}
            onScrollToSection={handleScrollToSection}
            onOpenAdminConsole={() => setCurrentView('admin-dashboard')}
            showBackToVarieties={true}
            onBackToVarieties={handleBackToVarieties}
          />
          <main className="flex-1">
            <AdminLoginPage
              onLoginSuccess={() => setCurrentView('admin-dashboard')}
              onBackToSite={handleBackToVarieties}
            />
          </main>
          <Footer settings={settings} onScrollToSection={handleScrollToSection} />
        </div>
      );
    }

    return (
      <AdminLayout
        currentTab={adminTab}
        onTabChange={(tab) => {
          setAdminTab(tab);
          if (tab === 'add-variety') setEditingVariety(null);
        }}
        onExitAdmin={handleBackToVarieties}
      >
        {adminTab === 'dashboard' && (
          <AdminDashboard
            varieties={allVarieties}
            onNavigateTab={(tab) => {
              setAdminTab(tab);
              if (tab === 'add-variety') setEditingVariety(null);
            }}
            onEditVariety={(v) => {
              setEditingVariety(v);
              setAdminTab('edit-variety');
            }}
            onTogglePublish={handleTogglePublish}
            onSeedData={handleTriggerSeed}
            seeding={seeding}
          />
        )}

        {adminTab === 'manage-varieties' && (
          <ManageVarietiesPage
            varieties={allVarieties}
            onAddNew={() => {
              setEditingVariety(null);
              setAdminTab('add-variety');
            }}
            onEditVariety={(v) => {
              setEditingVariety(v);
              setAdminTab('edit-variety');
            }}
            onDeleteVariety={handleDeleteVariety}
            onTogglePublish={handleTogglePublish}
            onPreviewVariety={(v) => {
              setSelectedVariety(v);
              setCurrentView('variety-detail');
            }}
          />
        )}

        {(adminTab === 'add-variety' || adminTab === 'edit-variety') && (
          <VarietyFormPage
            initialVariety={editingVariety}
            onSave={handleSaveVariety}
            onCancel={() => {
              setEditingVariety(null);
              setAdminTab('manage-varieties');
            }}
            allVarieties={allVarieties}
          />
        )}

        {adminTab === 'gallery' && <ImageGalleryPage varieties={allVarieties} />}

        {adminTab === 'content' && (
          <WebsiteContentPage contentMap={contentMap} onSaveContent={handleSaveContent} />
        )}

        {adminTab === 'settings' && (
          <SettingsPage
            settings={settings}
            onSaveSettings={handleSaveSettings}
            onSeedData={handleTriggerSeed}
            seeding={seeding}
            varietiesCount={allVarieties.length}
          />
        )}
      </AdminLayout>
    );
  }

  // Dedicated Admin Login route if accessed directly via #admin-login
  if (currentView === 'admin-login') {
    return (
      <div className="min-h-screen flex flex-col bg-[#faf7f2]">
        <Navbar
          activeSection={activeSection}
          onScrollToSection={handleScrollToSection}
          onOpenAdminConsole={() => setCurrentView('admin-dashboard')}
          showBackToVarieties={true}
          onBackToVarieties={handleBackToVarieties}
        />
        <main className="flex-1">
          <AdminLoginPage
            onLoginSuccess={() => setCurrentView('admin-dashboard')}
            onBackToSite={handleBackToVarieties}
          />
        </main>
        <Footer settings={settings} onScrollToSection={handleScrollToSection} />
      </div>
    );
  }

  // Public Single-Page Website (or Variety Detail View)
  return (
    <div className="min-h-screen flex flex-col bg-[#faf7f2]">
      <Navbar
        activeSection={activeSection}
        onScrollToSection={handleScrollToSection}
        onOpenAdminConsole={() => setCurrentView('admin-dashboard')}
        showBackToVarieties={currentView === 'variety-detail'}
        onBackToVarieties={handleBackToVarieties}
      />
      <main className="flex-1">
        {currentView === 'variety-detail' && selectedVariety ? (
          <VarietyDetailPage
            variety={selectedVariety}
            allVarieties={publishedVarieties}
            onBack={handleBackToVarieties}
            onSelectVariety={handleSelectVariety}
            onEditVariety={(v) => {
              setEditingVariety(v);
              setAdminTab('edit-variety');
              setCurrentView('admin-dashboard');
            }}
          />
        ) : (
          <SinglePageShowcase
            varieties={publishedVarieties}
            loading={loadingVarieties}
            contentMap={contentMap}
            settings={settings}
            onSelectVariety={handleSelectVariety}
            onEnterAdminConsole={() => setCurrentView('admin-dashboard')}
            onOpenInstagramSettings={() => {
              setAdminTab('settings');
              setCurrentView('admin-dashboard');
            }}
          />
        )}
      </main>
      <Footer settings={settings} onScrollToSection={handleScrollToSection} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}
