import React, { useState, useMemo } from 'react';
import {
  Search,
  Filter,
  Sparkles,
  X,
  SlidersHorizontal,
  RefreshCw,
  MapPin,
  Clock,
  Phone,
  Mail,
  ExternalLink,
  Instagram,
  User,
  KeyRound,
  Lock,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Leaf,
  LogOut,
  Heart,
  Maximize2,
  Camera,
  Star,
  Sprout,
  Car,
  BadgeCheck,
  Film,
  Play,
  LayoutGrid
} from 'lucide-react';
import { MangoVariety, WebsiteContent, AdminSettings } from '../../types/mango';
import { VarietyCard } from '../../components/varieties/VarietyCard';
import { useAuth } from '../../context/AuthContext';
import { parseInstagramPostUrl, ParsedInstagramPost } from '../../utils/instagram';

interface SinglePageShowcaseProps {
  varieties: MangoVariety[];
  loading: boolean;
  contentMap: Record<string, WebsiteContent>;
  settings: AdminSettings | null;
  onSelectVariety: (variety: MangoVariety) => void;
  onEnterAdminConsole: () => void;
  onOpenInstagramSettings?: () => void;
}

const DEFAULT_IG_PHOTOS = [
  {
    url: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=900&auto=format&fit=crop',
    caption: 'Sun-ripened Alphonso harvest at dawn',
  },
  {
    url: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=900&auto=format&fit=crop',
    caption: 'Golden orchard canopy clusters',
  },
  {
    url: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?q=80&w=900&auto=format&fit=crop',
    caption: 'Saffron Kesar fresh from the Gir lineage trees',
  },
  {
    url: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=900&auto=format&fit=crop',
    caption: 'Morning light across the 120-acre mango grove',
  },
  {
    url: 'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=900&auto=format&fit=crop',
    caption: 'Velvety fiberless slices — natural tree ripened',
  },
  {
    url: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=900&auto=format&fit=crop',
    caption: 'Spring picking baskets in the south orchard block',
  },
];

export const SinglePageShowcase: React.FC<SinglePageShowcaseProps> = ({
  varieties,
  loading,
  contentMap,
  settings,
  onSelectVariety,
  onEnterAdminConsole,
  onOpenInstagramSettings,
}) => {
  const { user, isAdmin, loginWithGoogle, loginWithEmail, logout } = useAuth();

  // Varieties filter states
  const [search, setSearch] = useState('');
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'brix' | 'season'>('name');

  // Instagram feed tab & lightbox
  const [igTab, setIgTab] = useState<'all' | 'photos' | 'videos'>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<{
    url: string;
    videoUrl?: string;
    mediaType?: 'image' | 'video';
    caption: string;
    postUrl?: string;
  } | null>(null);

  // Hidden profile login state
  const [showProfileLogin, setShowProfileLogin] = useState(false);
  const [avatarTapCount, setAvatarTapCount] = useState(0);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const heroContent = contentMap['home_hero'];

  const filteredVarieties = useMemo(() => {
    return varieties
      .filter((v) => {
        const q = search.toLowerCase().trim();
        const matchesSearch =
          !q ||
          v.varietyName.toLowerCase().includes(q) ||
          v.origin?.toLowerCase().includes(q) ||
          v.taste?.toLowerCase().includes(q) ||
          v.shortDescription?.toLowerCase().includes(q) ||
          v.characteristics?.toLowerCase().includes(q);

        const matchesSeason =
          selectedSeason === 'all' ||
          (v.season && v.season.toLowerCase().includes(selectedSeason.toLowerCase()));

        let matchesFlavor = true;
        if (selectedFlavor !== 'all' && v.taste) {
          matchesFlavor = v.taste.toLowerCase().includes(selectedFlavor.toLowerCase());
        }

        return matchesSearch && matchesSeason && matchesFlavor;
      })
      .sort((a, b) => {
        if (sortBy === 'name') {
          return a.varietyName.localeCompare(b.varietyName);
        } else if (sortBy === 'brix') {
          return (b.brixSweetness || 0) - (a.brixSweetness || 0);
        } else if (sortBy === 'season') {
          return (a.season || '').localeCompare(b.season || '');
        }
        return 0;
      });
  }, [varieties, search, selectedSeason, selectedFlavor, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setSelectedSeason('all');
    setSelectedFlavor('all');
    setSortBy('name');
  };

  const isFiltered = search !== '' || selectedSeason !== 'all' || selectedFlavor !== 'all';

  // Location & Contact Data from Firestore settings (with fallback over legacy placeholders)
  const rawAddress = settings?.contactDetails?.address;
  const rawHours = settings?.contactDetails?.visitingHours;
  const rawPhone = settings?.contactDetails?.phone;
  const rawCoords = settings?.contactDetails?.coordinates;
  const rawMapsUrl = settings?.contactDetails?.googleMapsUrl;

  const locationInfo = {
    address:
      !rawAddress || rawAddress.includes('120 Sun Valley Grove')
        ? 'ADB Rd, near Rupai Ganapathi Temple, Vadisaleru, Rangampeta, Andhra Pradesh 533294'
        : rawAddress,
    visitingHours:
      !rawHours || rawHours.includes('Tuesday – Sunday')
        ? 'Daily, 6:00 AM – 8:00 PM'
        : rawHours,
    phone:
      !rawPhone || rawPhone === '+1 (555) 349-6264'
        ? '+91 94411 19632'
        : rawPhone,
    email: settings?.contactDetails?.email || 'info@parkmango.org',
    coordinates:
      !rawCoords || rawCoords.includes('18°58\'42"N')
        ? 'Vadisaleru, Rangampeta · East Godavari, AP'
        : rawCoords,
    googleMapsUrl:
      !rawMapsUrl || rawMapsUrl.includes('18.9783,73.2383')
        ? 'https://www.google.com/maps/search/?api=1&query=PARK+Mango+Farm+ADB+Rd+near+Rupai+Ganapathi+Temple+Vadisaleru+Rangampeta+Andhra+Pradesh+533294'
        : rawMapsUrl,
    ratingSummary:
      settings?.contactDetails?.ratingSummary || '4.7/5 (29 reviews on Google Maps)',
    farmingHighlights:
      settings?.contactDetails?.farmingHighlights ||
      'Features roughly 60 rare and specialty mango varieties grown with organic practices, alongside ultra-high-density cultivation.',
    amenitiesSummary:
      settings?.contactDetails?.amenitiesSummary ||
      'Offers free parking (garage, lot, and street parking), a gender-neutral restroom, pet-friendly access (dogs allowed inside), and is women-owned and LGBTQ+ friendly.',
    justdialUrl:
      settings?.contactDetails?.justdialUrl ||
      'https://www.google.com/search?q=PARK+Mango+Farm+Vadisaleru+Justdial+reviews',
  };

  // Instagram Info from Firestore settings
  const rawIgUrl = settings?.socialLinks?.instagram;
  const rawIgHandle = settings?.socialLinks?.instagramHandle;
  const igInfo = {
    url:
      !rawIgUrl || rawIgUrl === 'https://instagram.com/parkmango_orchard'
        ? 'https://www.instagram.com/park_mangoes/'
        : rawIgUrl,
    handle:
      !rawIgHandle || rawIgHandle === '@parkmango_orchard'
        ? '@park_mangoes'
        : rawIgHandle,
    bio:
      settings?.socialLinks?.instagramBio ||
      'Daily harvest stories, sun-ripened heirloom mangoes, and orchard life straight from @park_mangoes.',
  };

  // Parse any live Instagram Post/Reel embed URLs configured by admin
  const instagramPostEmbeds = useMemo<ParsedInstagramPost[]>(() => {
    const urls = settings?.socialLinks?.instagramPostUrls || [];
    return urls
      .map((u) => parseInstagramPostUrl(u))
      .filter((item): item is ParsedInstagramPost => item !== null);
  }, [settings?.socialLinks?.instagramPostUrls]);

  // Prioritize real @park_mangoes Instagram photos curated by admin; fall back to orchard/variety gallery
  const customIgPhotos = settings?.socialLinks?.instagramPhotos;
  const hasCustomIgPhotos = Array.isArray(customIgPhotos) && customIgPhotos.length > 0;

  const instagramFeed = useMemo(() => {
    if (hasCustomIgPhotos && customIgPhotos) {
      return customIgPhotos.map((p) => ({
        url: p.imageUrl,
        videoUrl: p.videoUrl,
        mediaType: p.mediaType || (p.videoUrl ? ('video' as const) : ('image' as const)),
        caption: p.caption || `${igInfo.handle} Orchard Post`,
        postUrl: p.postUrl || igInfo.url,
      }));
    }
    const fromVarieties = varieties
      .filter((v) => v.mainImageUrl)
      .slice(0, 6)
      .map((v) => ({
        url: v.mainImageUrl,
        videoUrl: undefined,
        mediaType: 'image' as const,
        caption: `${v.varietyName} — ${v.origin || 'Park Mango Orchard'}`,
        postUrl: igInfo.url,
      }));
    if (fromVarieties.length >= 6) return fromVarieties;
    const needed = 6 - fromVarieties.length;
    return [
      ...fromVarieties,
      ...DEFAULT_IG_PHOTOS.slice(0, needed).map((p) => ({
        ...p,
        videoUrl: undefined,
        mediaType: 'image' as const,
        postUrl: igInfo.url,
      })),
    ];
  }, [hasCustomIgPhotos, customIgPhotos, varieties, igInfo.handle, igInfo.url]);

  const filteredIgEmbeds = useMemo(() => {
    if (igTab === 'all') return instagramPostEmbeds;
    if (igTab === 'videos') {
      return instagramPostEmbeds.filter((e) => e.type === 'reel' || e.type === 'tv');
    }
    return instagramPostEmbeds.filter((e) => e.type === 'p');
  }, [instagramPostEmbeds, igTab]);

  const filteredIgMedia = useMemo(() => {
    if (igTab === 'all') return instagramFeed;
    if (igTab === 'videos') {
      return instagramFeed.filter((m) => m.mediaType === 'video');
    }
    return instagramFeed.filter((m) => m.mediaType !== 'video');
  }, [instagramFeed, igTab]);

  // Profile Info
  const rawCuratorName = settings?.profileInfo?.curatorName;
  const rawCuratorTitle = settings?.profileInfo?.curatorTitle;
  const rawCuratorBio = settings?.profileInfo?.curatorBio;
  const profileInfo = {
    curatorName:
      !rawCuratorName || rawCuratorName === 'Park Mango Orchard Sanctuary'
        ? 'PARK Mango Farm'
        : rawCuratorName,
    curatorTitle:
      !rawCuratorTitle || rawCuratorTitle === 'Heritage Mango Conservatory'
        ? 'Horticulture Hub · Vadisaleru, Rangampeta'
        : rawCuratorTitle,
    curatorBio:
      !rawCuratorBio || rawCuratorBio.includes('Stewarding rare tropical')
        ? 'A horticulture hub in Vadisaleru, Rangampeta (East Godavari district, Andhra Pradesh), known for growing around 60 rare and specialty mango varieties with organic practices and ultra-high-density cultivation.'
        : rawCuratorBio,
    establishedYear: settings?.profileInfo?.establishedYear || '1998',
  };

  // Hidden Profile Login handlers
  const handleAvatarTap = () => {
    const next = avatarTapCount + 1;
    if (next >= 3) {
      setShowProfileLogin(true);
      setAvatarTapCount(0);
    } else {
      setAvatarTapCount(next);
    }
  };

  const handleGoogleSignIn = async () => {
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setAuthError(err?.message || 'Google Sign-In failed or was cancelled.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      await loginWithEmail(emailInput, passwordInput);
      setEmailInput('');
      setPasswordInput('');
    } catch (err: any) {
      let msg = err?.message || 'Sign-in failed.';
      if (
        msg.includes('user-not-found') ||
        msg.includes('wrong-password') ||
        msg.includes('invalid-credential')
      ) {
        msg = 'Invalid email or password.';
      }
      setAuthError(msg);
    } finally {
      setAuthSubmitting(false);
    }
  };

  return (
    <div className="pb-20 space-y-20">
      {/* ===================================================================== */}
      {/* SECTION 1: MANGO VARIETIES SHOWCASE (SINGLE PAGE PRIMARY CONTENT)      */}
      {/* ===================================================================== */}
      <section id="varieties-section" className="scroll-mt-24">
        {/* Compact Botanical Hero Banner */}
        <div className="relative bg-[#0d281e] text-white overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src={
                heroContent?.imageUrl ||
                'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1800&auto=format&fit=crop'
              }
              alt="Park Mango Orchard"
              className="w-full h-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d281e] via-[#0d281e]/75 to-[#0d281e]/85" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 fill-amber-300" />
                <span>Mango Varieties Showcase</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                {heroContent?.heading || 'Heritage & Tropical Mango Varieties'}
              </h1>
              <p className="text-stone-200 text-sm sm:text-base leading-relaxed max-w-2xl">
                {heroContent?.description ||
                  'Explore every documented mango cultivar grown at Park Mango—complete with taste profiles, brix sweetness, harvest windows, and botanical traits.'}
              </p>
            </div>
          </div>
        </div>

        {/* Search, Filter & Varieties Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20 space-y-8">
          {/* Filter and Search Controls Bar */}
          <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-xl border border-stone-200/90 space-y-4">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search mango varieties by name, origin, taste, or season..."
                  className="w-full pl-11 pr-10 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
                  <Filter className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Season:</span>
                  <select
                    value={selectedSeason}
                    onChange={(e) => setSelectedSeason(e.target.value)}
                    className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Seasons</option>
                    <option value="early">Early (Apr–May)</option>
                    <option value="mid">Mid (May–Jun)</option>
                    <option value="late">Late (Jul–Aug)</option>
                    <option value="year">Spring / Year-Round</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Flavor:</span>
                  <select
                    value={selectedFlavor}
                    onChange={(e) => setSelectedFlavor(e.target.value)}
                    className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="all">All Flavors</option>
                    <option value="saffron">Saffron &amp; Honey</option>
                    <option value="sweet">Rich Sweetness</option>
                    <option value="floral">Floral &amp; Muscat</option>
                    <option value="citrus">Citrus Sub-Acid</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500" />
                  <span>Sort:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as 'name' | 'brix' | 'season')}
                    className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
                  >
                    <option value="name">Name (A-Z)</option>
                    <option value="brix">Sweetness (°Brix)</option>
                    <option value="season">Harvest Season</option>
                  </select>
                </div>

                {isFiltered && (
                  <button
                    onClick={resetFilters}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 transition-colors"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-100">
              <div>
                Showing <strong className="text-stone-900">{filteredVarieties.length}</strong> of{' '}
                {varieties.length} mango varieties
              </div>
              {isFiltered && <span className="text-amber-700 font-semibold">Filter active</span>}
            </div>
          </div>

          {/* Varieties Grid */}
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-3xl p-4 border border-stone-200 animate-pulse space-y-4"
                >
                  <div className="aspect-4/3 bg-stone-200 rounded-2xl w-full"></div>
                  <div className="h-6 bg-stone-200 rounded-md w-3/4"></div>
                  <div className="h-4 bg-stone-200 rounded-md w-full"></div>
                  <div className="h-4 bg-stone-200 rounded-md w-1/2"></div>
                </div>
              ))}
            </div>
          ) : filteredVarieties.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 shadow-sm space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 rounded-3xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-stone-900">No Varieties Found</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                No mango varieties match your active search criteria. Try clearing your filters.
              </p>
              <button
                onClick={resetFilters}
                className="px-5 py-2.5 rounded-xl bg-[#0f2e22] text-white text-xs font-bold shadow-md hover:bg-[#164433] transition-all"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredVarieties.map((variety) => (
                <VarietyCard
                  key={variety.id || variety.slug}
                  variety={variety}
                  onSelect={onSelectVariety}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 2: LOCATION SECTION (DIRECTLY BELOW MANGO VARIETIES)          */}
      {/* ===================================================================== */}
      <section id="location-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200/90 shadow-sm space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Location & Hours Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Location &amp; Hours</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100/80 px-3 py-1 rounded-full">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                    <span>{locationInfo.ratingSummary}</span>
                  </div>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f2e22]">
                  PARK Mango Farm
                </h2>
                <p className="text-stone-600 text-sm mt-2 leading-relaxed">
                  Horticulture hub in Vadisaleru, Rangampeta (East Godavari district, Andhra Pradesh), known for growing around 60 mango varieties.
                </p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                      Address
                    </div>
                    <div className="text-stone-700 mt-0.5 leading-relaxed font-medium">
                      {locationInfo.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                      Hours
                    </div>
                    <div className="text-stone-700 mt-0.5 leading-relaxed font-medium">
                      {locationInfo.visitingHours}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900 text-[11px] uppercase tracking-wider">
                        Phone
                      </div>
                      <a
                        href={`tel:${locationInfo.phone.replace(/\s+/g, '')}`}
                        className="text-emerald-800 hover:underline text-xs font-mono font-bold mt-0.5 inline-block"
                      >
                        {locationInfo.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-bold text-stone-900 text-[11px] uppercase tracking-wider">
                        Email
                      </div>
                      <div className="text-stone-600 text-xs font-mono mt-0.5">
                        {locationInfo.email}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={locationInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all"
                >
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>

                <a
                  href={locationInfo.justdialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-xs font-bold transition-all"
                >
                  <Star className="w-4 h-4 text-amber-600" />
                  <span>PARK Mango Farm on Justdial</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                </a>
              </div>
            </div>

            {/* Interactive Google Map Card */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden aspect-16/10 bg-emerald-950 shadow-lg border border-stone-200">
                <iframe
                  title="PARK Mango Farm Vadisaleru Map"
                  src="https://maps.google.com/maps?q=PARK%20Mango%20Farm%20ADB%20Rd%20Vadisaleru%20Rangampeta%20Andhra%20Pradesh%20533294&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
                <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 bg-[#0d281e]/90 backdrop-blur-sm text-white px-4 py-2.5 rounded-2xl border border-white/10">
                  <div>
                    <div className="font-serif font-bold text-sm">
                      PARK Mango Farm
                    </div>
                    <div className="text-[11px] text-amber-200">
                      {locationInfo.coordinates}
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-300 shrink-0">
                    <Star className="w-3.5 h-3.5 fill-amber-300" />
                    <span>4.7/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Highlights & Visitor Info */}
          <div className="pt-6 border-t border-stone-100 space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-900">
              <BadgeCheck className="w-4 h-4 text-amber-600" />
              <span>Highlights &amp; Visitor Info</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/70 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0f2e22]">
                  <Sprout className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Varieties &amp; Farming</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {locationInfo.farmingHighlights}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-amber-50/50 border border-amber-200/70 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0f2e22]">
                  <Car className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>Amenities &amp; Policies</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  {locationInfo.amenitiesSummary}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-[#0f2e22]">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500 shrink-0" />
                  <span>Listings &amp; Reviews</span>
                </div>
                <p className="text-xs text-stone-700 leading-relaxed">
                  Rated <strong>{locationInfo.ratingSummary}</strong>. Check PARK Mango Farm on Justdial or browse local reviews for directions and visitor experiences.
                </p>
                <a
                  href={locationInfo.justdialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:underline pt-1"
                >
                  <span>Browse Justdial Listing &amp; Reviews</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 3: INSTAGRAM SECTION (BELOW LOCATION)                         */}
      {/* ===================================================================== */}
      <section id="instagram-section" className="scroll-mt-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#f4efe4] rounded-3xl p-8 sm:p-10 border border-stone-200/90 space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 shrink-0 shadow-md">
                <div className="w-full h-full rounded-[14px] bg-[#0f2e22] text-amber-300 flex items-center justify-center">
                  <Instagram className="w-7 h-7" />
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-800 bg-rose-100/80 px-3 py-0.5 rounded-full">
                  <Camera className="w-3.5 h-3.5" />
                  <span>Instagram Page</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f2e22]">
                  {igInfo.handle}
                </h2>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {igInfo.bio}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {isAdmin && onOpenInstagramSettings && (
                <button
                  type="button"
                  onClick={onOpenInstagramSettings}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-stone-300 hover:bg-stone-50 text-[#0f2e22] text-xs font-bold shadow-xs transition-all cursor-pointer"
                >
                  <Camera className="w-4 h-4 text-amber-600" />
                  <span>Add Posts, Photos &amp; Videos</span>
                </button>
              )}
              <a
                href={igInfo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:opacity-95 text-white text-xs font-bold shadow-lg transition-all"
              >
                <Instagram className="w-4 h-4" />
                <span>Open {igInfo.handle}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-80" />
              </a>
            </div>
          </div>

          {/* Instagram Profile Filter Tabs: All Posts / Photos / Videos & Reels */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-stone-300/60 py-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIgTab('all')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  igTab === 'all'
                    ? 'bg-[#0f2e22] text-white shadow-xs'
                    : 'bg-white/70 text-stone-700 hover:bg-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>All Posts</span>
              </button>
              <button
                type="button"
                onClick={() => setIgTab('photos')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  igTab === 'photos'
                    ? 'bg-[#0f2e22] text-white shadow-xs'
                    : 'bg-white/70 text-stone-700 hover:bg-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Photos</span>
              </button>
              <button
                type="button"
                onClick={() => setIgTab('videos')}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  igTab === 'videos'
                    ? 'bg-[#0f2e22] text-white shadow-xs'
                    : 'bg-white/70 text-stone-700 hover:bg-white'
                }`}
              >
                <Film className="w-3.5 h-3.5" />
                <span>Videos &amp; Reels</span>
              </button>
            </div>

            <a
              href="https://www.instagram.com/park_mangoes/reels/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 hover:underline"
            >
              <Film className="w-3.5 h-3.5" />
              <span>Watch Reels on Instagram</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          {/* Live Instagram Post & Video Reel Embeds */}
          {filteredIgEmbeds.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIgEmbeds.map((embed) => {
                const isReel = embed.type === 'reel' || embed.type === 'tv';
                return (
                  <div
                    key={embed.shortcode}
                    className="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm flex flex-col"
                  >
                    <iframe
                      src={embed.embedUrl}
                      title={`Instagram ${isReel ? 'reel' : 'post'} ${embed.shortcode}`}
                      loading="lazy"
                      className={`w-full border-0 bg-white ${isReel ? 'h-[540px]' : 'h-[480px]'}`}
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                    <a
                      href={embed.permalink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-3 bg-stone-50 border-t border-stone-100 text-xs font-bold text-rose-700 hover:text-rose-800 flex items-center justify-between"
                    >
                      <span className="flex items-center gap-1.5">
                        {isReel ? (
                          <Film className="w-3.5 h-3.5" />
                        ) : (
                          <Instagram className="w-3.5 h-3.5" />
                        )}
                        <span>
                          View {isReel ? 'Video Reel' : 'Post'} on {igInfo.handle}
                        </span>
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                );
              })}
            </div>
          )}

          {/* Instagram Photos & Videos Grid */}
          {(hasCustomIgPhotos || instagramPostEmbeds.length === 0) && filteredIgMedia.length > 0 && (
            <div
              className={`grid gap-4 ${
                hasCustomIgPhotos && filteredIgMedia.length <= 4
                  ? 'grid-cols-2 sm:grid-cols-4'
                  : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6'
              }`}
            >
              {filteredIgMedia.map((post, idx) => {
                const isVideo = post.mediaType === 'video' && Boolean(post.videoUrl);
                return (
                  <div
                    key={idx}
                    onClick={() => setLightboxPhoto(post)}
                    className="group relative aspect-square rounded-2xl overflow-hidden bg-stone-200 border border-white shadow-sm cursor-pointer"
                  >
                    {isVideo && post.videoUrl ? (
                      <video
                        src={post.videoUrl}
                        poster={post.url}
                        muted
                        playsInline
                        preload="metadata"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 bg-black"
                      />
                    ) : (
                      <img
                        src={post.url}
                        alt={post.caption}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                      />
                    )}

                    {isVideo && (
                      <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/65 text-white flex items-center justify-center backdrop-blur-xs shadow-md">
                        <Play className="w-4 h-4 fill-white ml-0.5" />
                      </div>
                    )}

                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 text-white">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold tracking-wide uppercase bg-black/40 px-2 py-0.5 rounded-full">
                          {isVideo ? 'Video' : igInfo.handle}
                        </span>
                        <Maximize2 className="w-4 h-4 opacity-80" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-1 text-[11px] font-bold">
                          {isVideo ? (
                            <>
                              <Play className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                              <span>Play Video</span>
                            </>
                          ) : (
                            <>
                              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                              <span>View Photo</span>
                            </>
                          )}
                        </div>
                        <p className="text-[11px] leading-tight line-clamp-2 text-stone-200">
                          {post.caption}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Empty state when Videos & Reels tab has no embedded reels or uploaded videos yet */}
          {igTab === 'videos' && filteredIgEmbeds.length === 0 && filteredIgMedia.length === 0 && (
            <div className="bg-white/80 rounded-2xl p-8 text-center border border-stone-200 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center mx-auto">
                <Film className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0f2e22]">
                Watch {igInfo.handle} Reels &amp; Orchard Videos
              </h3>
              <p className="text-xs text-stone-600 max-w-md mx-auto leading-relaxed">
                View seasonal harvest clips and mango orchard reels directly on Instagram, or add Instagram Reel links in Admin Settings to play them right here.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <a
                  href="https://www.instagram.com/park_mangoes/reels/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white text-xs font-bold shadow-sm"
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Open @park_mangoes Reels</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                {isAdmin && onOpenInstagramSettings && (
                  <button
                    type="button"
                    onClick={onOpenInstagramSettings}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0f2e22] text-white text-xs font-bold cursor-pointer"
                  >
                    <Film className="w-3.5 h-3.5 text-amber-400" />
                    <span>Add Reel / Video</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: PROFILE SECTION & HIDDEN ADMIN LOGIN (BELOW INSTAGRAM)     */}
      {/* ===================================================================== */}
      <section id="profile-section" className="scroll-mt-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-white rounded-3xl p-8 sm:p-10 border border-stone-200/90 shadow-sm space-y-6">
          {/* Orchard Profile Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {/* Tapping avatar 3 times or clicking subtle corner lock reveals hidden login */}
              <button
                type="button"
                onClick={handleAvatarTap}
                className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-[#0f2e22] text-white flex items-center justify-center shadow-md shrink-0 cursor-default select-none focus:outline-none"
                aria-label="Orchard Profile Emblem"
              >
                <Leaf className="w-8 h-8 transform -rotate-12" />
              </button>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Profile
                  </span>
                  <span className="text-xs text-stone-400 font-medium">
                    Est. {profileInfo.establishedYear}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0f2e22] mt-1">
                  {profileInfo.curatorName}
                </h2>
                <p className="text-xs font-semibold text-amber-700">{profileInfo.curatorTitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-xs font-semibold text-stone-600">
              <div className="px-4 py-2 rounded-2xl bg-stone-50 border border-stone-200 text-center">
                <div className="font-serif text-lg font-bold text-[#0f2e22]">
                  {varieties.length}
                </div>
                <div className="text-[11px] text-stone-500">Varieties</div>
              </div>
            </div>
          </div>

          <p className="text-sm text-stone-600 leading-relaxed">
            {profileInfo.curatorBio}
          </p>

          {/* Subtle / Hidden Curator Sign-In Trigger tucked quietly in bottom bar */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-stone-400">
              <User className="w-3.5 h-3.5" />
              <span>Park Mango Orchard Profile</span>
            </div>

            {/* Discreet hidden trigger: low-contrast key button */}
            <button
              type="button"
              onClick={() => setShowProfileLogin((prev) => !prev)}
              className="p-2 rounded-xl text-stone-300 hover:text-emerald-800 hover:bg-stone-50 transition-colors cursor-pointer"
              title="Profile Access"
              aria-label="Profile Access"
            >
              <KeyRound className="w-4 h-4" />
            </button>
          </div>

          {/* Revealed Profile Sign-In Panel (Hidden by default unless triggered or already signed in) */}
          {(showProfileLogin || user) && (
            <div className="mt-4 pt-6 border-t border-stone-200/80 animate-in fade-in slide-in-from-top-2 duration-200">
              {user && isAdmin ? (
                <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-xl bg-emerald-700 text-white flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="font-serif text-base font-bold text-emerald-950">
                        Curator Session Active
                      </div>
                      <div className="text-xs text-emerald-800">
                        Signed in as <strong>{user.email}</strong>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <button
                      type="button"
                      onClick={onEnterAdminConsole}
                      className="flex-1 sm:flex-initial px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Open Dashboard</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                    </button>
                    <button
                      type="button"
                      onClick={logout}
                      className="px-3.5 py-2.5 rounded-xl border border-stone-300 bg-white text-stone-700 hover:bg-stone-50 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              ) : user && !isAdmin ? (
                <div className="p-6 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-stone-900">
                        Access Restricted
                      </div>
                      <div className="text-xs text-stone-600">
                        {user.email} is not authorized as an orchard curator.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={logout}
                    className="px-4 py-2 rounded-xl bg-white border border-stone-300 text-stone-700 hover:bg-stone-50 text-xs font-bold cursor-pointer"
                  >
                    Sign Out
                  </button>
                </div>
              ) : (
                <div className="max-w-md mx-auto bg-stone-50/80 rounded-2xl p-6 border border-stone-200 space-y-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-[#0f2e22]" />
                      <h3 className="font-serif text-lg font-bold text-[#0f2e22]">
                        Curator Profile Sign In
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowProfileLogin(false)}
                      className="p-1 rounded-lg text-stone-400 hover:text-stone-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {authError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-2 text-xs text-rose-700">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{authError}</span>
                    </div>
                  )}

                  {/* Option 1: Google Sign-In */}
                  <button
                    type="button"
                    disabled={authSubmitting}
                    onClick={handleGoogleSignIn}
                    className="w-full py-2.5 px-4 rounded-xl border border-stone-300 bg-white hover:bg-stone-50 text-stone-800 font-bold text-xs shadow-2xs transition-all flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-50"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.15z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.24v3.15C3.26 21.36 7.33 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.24C.45 8.15 0 9.99 0 12s.45 3.85 1.24 5.42l4.04-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.24 6.58l4.04 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                      />
                    </svg>
                    <span>Continue with Google</span>
                  </button>

                  <div className="relative flex items-center justify-center">
                    <div className="border-t border-stone-200 w-full"></div>
                    <span className="bg-stone-50 px-2.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 shrink-0">
                      Or Email &amp; Password
                    </span>
                  </div>

                  {/* Option 2: Email & Password Sign-In */}
                  <form onSubmit={handleEmailSignIn} className="space-y-3">
                    <div>
                      <input
                        type="email"
                        required
                        value={emailInput}
                        onChange={(e) => setEmailInput(e.target.value)}
                        placeholder="Email address"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        required
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Password"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={authSubmitting}
                      className="w-full py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] disabled:opacity-50 text-white font-bold text-xs shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <span>Sign In</span>
                      <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Instagram Lightbox */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md cursor-pointer animate-in fade-in duration-150"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="aspect-square bg-stone-100">
              {lightboxPhoto.mediaType === 'video' && lightboxPhoto.videoUrl ? (
                <video
                  src={lightboxPhoto.videoUrl}
                  poster={lightboxPhoto.url}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <img
                  src={lightboxPhoto.url}
                  alt={lightboxPhoto.caption}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
            <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-stone-700 font-medium">
                <Instagram className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{lightboxPhoto.caption}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={lightboxPhoto.postUrl || igInfo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 text-white text-xs font-bold shadow-xs"
                >
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  onClick={() => setLightboxPhoto(null)}
                  className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-xs font-bold text-stone-700 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
