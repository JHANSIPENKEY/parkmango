import React from 'react';
import { Leaf, MapPin, Instagram, User, Sparkles } from 'lucide-react';
import { AdminSettings } from '../../types/mango';

interface FooterProps {
  settings: AdminSettings | null;
  onScrollToSection: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ settings, onScrollToSection }) => {
  const websiteName = settings?.websiteName || 'PARK MANGO';
  const rawAddress = settings?.contactDetails?.address;
  const address =
    !rawAddress || rawAddress.includes('120 Sun Valley Grove')
      ? 'ADB Rd, near Rupai Ganapathi Temple, Vadisaleru, Rangampeta, Andhra Pradesh 533294'
      : rawAddress;
  const rawHandle = settings?.socialLinks?.instagramHandle;
  const instagramHandle =
    !rawHandle || rawHandle === '@parkmango_orchard' ? '@park_mangoes' : rawHandle;

  return (
    <footer className="bg-[#0b241a] text-stone-200 pt-12 pb-10 border-t border-emerald-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-emerald-900/60">
          {/* Brand */}
          <div className="space-y-3 max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Leaf className="w-5 h-5 text-[#0b241a]" />
              </div>
              <span className="font-serif text-xl font-bold tracking-tight text-white uppercase">
                {websiteName}
              </span>
            </div>
            <p className="text-stone-300 text-xs leading-relaxed">
              An informational showcase dedicated to documenting heirloom and tropical mango varieties. Non-commercial botanical archive.
            </p>
          </div>

          {/* Single-Page Section Links */}
          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold">
            <button
              onClick={() => onScrollToSection('varieties-section')}
              className="flex items-center gap-1.5 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Mango Varieties</span>
            </button>
            <button
              onClick={() => onScrollToSection('location-section')}
              className="flex items-center gap-1.5 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Location</span>
            </button>
            <button
              onClick={() => onScrollToSection('instagram-section')}
              className="flex items-center gap-1.5 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <Instagram className="w-3.5 h-3.5" />
              <span>{instagramHandle}</span>
            </button>
            <button
              onClick={() => onScrollToSection('profile-section')}
              className="flex items-center gap-1.5 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              <span>Profile</span>
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
          <div>
            &copy; {new Date().getFullYear()} {websiteName}. All rights reserved.
          </div>
          <div className="text-[11px] text-stone-400 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate max-w-xs sm:max-w-md">{address}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
