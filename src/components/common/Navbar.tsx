import React, { useState } from 'react';
import { Leaf, Menu, X, ShieldCheck, MapPin, Instagram, User, Sparkles } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface NavbarProps {
  activeSection?: string;
  onScrollToSection: (sectionId: string) => void;
  onOpenAdminConsole: () => void;
  showBackToVarieties?: boolean;
  onBackToVarieties?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection = 'varieties-section',
  onScrollToSection,
  onOpenAdminConsole,
  showBackToVarieties = false,
  onBackToVarieties,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAdmin } = useAuth();

  const handleSectionClick = (sectionId: string) => {
    if (showBackToVarieties && onBackToVarieties) {
      onBackToVarieties();
      setTimeout(() => {
        onScrollToSection(sectionId);
      }, 60);
    } else {
      onScrollToSection(sectionId);
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Mango Varieties', id: 'varieties-section', icon: Sparkles },
    { label: 'Location', id: 'location-section', icon: MapPin },
    { label: 'Instagram', id: 'instagram-section', icon: Instagram },
    { label: 'Profile', id: 'profile-section', icon: User },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200/80 shadow-xs transition-all">
      {/* Top micro-banner */}
      <div className="bg-[#0f2e22] text-[#f4eee0] text-xs py-1.5 px-4 text-center font-medium tracking-wide flex items-center justify-center gap-2">
        <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
        <span>Park Mango – Living Showcase of Heirloom &amp; Tropical Mango Varieties</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand */}
          <div
            onClick={() => handleSectionClick('varieties-section')}
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-emerald-700 flex items-center justify-center shadow-md shadow-amber-500/20 group-hover:scale-105 transition-transform">
              <Leaf className="w-6 h-6 text-white transform -rotate-12" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-2xl font-bold tracking-tight text-[#0f2e22]">
                  PARK MANGO
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold uppercase tracking-wider">
                  Varieties
                </span>
              </div>
              <p className="text-xs text-stone-500 font-medium tracking-wide -mt-0.5">
                Botanical Mango Archive
              </p>
            </div>
          </div>

          {/* Desktop Single-Page Section Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = !showBackToVarieties && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleSectionClick(link.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'text-[#0f2e22] bg-amber-50/90 shadow-2xs font-bold border border-amber-200/70'
                      : 'text-stone-600 hover:text-[#0f2e22] hover:bg-stone-50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 opacity-75" />
                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Area: Show Console ONLY if already authenticated as Admin */}
          <div className="hidden md:flex items-center gap-3">
            {isAdmin && (
              <button
                onClick={onOpenAdminConsole}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-700 to-[#0f2e22] text-white text-xs font-bold shadow-md shadow-emerald-900/20 hover:shadow-lg transition-all cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Curator Console</span>
              </button>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white px-4 pt-3 pb-6 space-y-2 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <button
                key={link.id}
                onClick={() => handleSectionClick(link.id)}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-stone-700 hover:text-[#0f2e22] hover:bg-amber-50/60"
              >
                <Icon className="w-4 h-4 text-emerald-800" />
                <span>{link.label}</span>
              </button>
            );
          })}
          {isAdmin && (
            <div className="pt-3 border-t border-stone-100">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdminConsole();
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-[#0f2e22] text-white font-bold rounded-xl text-sm shadow-xs"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Curator Console</span>
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};
