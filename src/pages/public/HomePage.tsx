import React, { useState } from 'react';
import {
  Search,
  Sparkles,
  ArrowRight,
  Sun,
  Droplet,
  Compass,
  Award,
  Calendar,
  ChevronRight,
  Heart,
  Leaf
} from 'lucide-react';
import { MangoVariety, WebsiteContent } from '../../types/mango';
import { VarietyCard } from '../../components/varieties/VarietyCard';

interface HomePageProps {
  varieties: MangoVariety[];
  contentMap: Record<string, WebsiteContent>;
  onNavigate: (view: string, param?: string) => void;
  onSelectVariety: (variety: MangoVariety) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  varieties,
  contentMap,
  onNavigate,
  onSelectVariety,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSeasonTab, setActiveSeasonTab] = useState<'early' | 'mid' | 'late'>('early');

  const heroContent = contentMap['home_hero'];
  const storyContent = contentMap['orchard_story'];

  const featuredVarieties = varieties.slice(0, 6);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('varieties', searchQuery.trim());
    } else {
      onNavigate('varieties');
    }
  };

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#0d281e] text-white">
        {/* Ambient Orchard Backdrop */}
        <div className="absolute inset-0 z-0">
          <img
            src={
              heroContent?.imageUrl ||
              'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1800&auto=format&fit=crop'
            }
            alt="Park Mango Orchard"
            className="w-full h-full object-cover opacity-35 transform scale-102"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d281e] via-[#0d281e]/60 to-[#0d281e]/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
          {/* Botanical Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-amber-300 text-xs font-bold tracking-wider uppercase mb-8 shadow-inner animate-in fade-in slide-in-from-bottom-2 duration-500">
            <Sparkles className="w-3.5 h-3.5 fill-amber-300" />
            <span>Living Subtropical Botanical Heritage</span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1] drop-shadow-sm">
            {heroContent?.heading || 'The Living Sanctuary of Heritage Mangoes'}
          </h1>

          {/* Description */}
          <p className="text-stone-200 text-lg sm:text-xl font-normal max-w-3xl mx-auto mb-10 leading-relaxed font-sans drop-shadow-xs">
            {heroContent?.description ||
              'Explore the botanical richness, exquisite flavors, and centuries of horticultural craftsmanship at Park Mango. Preserving over 40 distinct heirloom cultivars across 120 acres of organic grove.'}
          </p>

          {/* Live Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-2xl mx-auto bg-white/95 backdrop-blur-md rounded-2xl p-2 sm:p-2.5 shadow-2xl flex flex-col sm:flex-row items-center gap-2 border border-stone-200"
          >
            <div className="flex-1 flex items-center gap-3 px-3 w-full">
              <Search className="w-5 h-5 text-stone-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by variety name (e.g., Alphonso, Kesar, Chaunsa)..."
                className="w-full bg-transparent text-stone-900 placeholder-stone-400 text-sm font-medium focus:outline-none py-1.5"
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white text-sm font-bold shadow-md shadow-amber-600/30 transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Explore</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Key Quick Attributes */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs font-semibold text-stone-300">
            <span className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" />
              <span>100% Tree-Ripened</span>
            </span>
            <span className="flex items-center gap-2">
              <Droplet className="w-4 h-4 text-emerald-400" />
              <span>Micro-Drip Organic Groves</span>
            </span>
            <span className="flex items-center gap-2">
              <Compass className="w-4 h-4 text-amber-300" />
              <span>Global Heirloom Lineages</span>
            </span>
            <span className="flex items-center gap-2">
              <Award className="w-4 h-4 text-rose-400" />
              <span>GI Certified Cultivars</span>
            </span>
          </div>
        </div>
      </section>

      {/* Orchard Impact Stats Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-20">
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-stone-200/90 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="border-r border-stone-100 last:border-none p-2">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0f2e22]">
              40+
            </div>
            <div className="text-xs uppercase tracking-wider text-amber-700 font-bold mt-1">
              Documented Cultivars
            </div>
            <div className="text-xs text-stone-500 mt-1">Heirloom & subtropical varieties</div>
          </div>

          <div className="border-r border-stone-100 last:border-none p-2">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0f2e22]">
              120
            </div>
            <div className="text-xs uppercase tracking-wider text-amber-700 font-bold mt-1">
              Protected Acres
            </div>
            <div className="text-xs text-stone-500 mt-1">Bio-diverse living arboretum</div>
          </div>

          <div className="border-r border-stone-100 last:border-none p-2">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0f2e22]">
              24° Brix
            </div>
            <div className="text-xs uppercase tracking-wider text-amber-700 font-bold mt-1">
              Peak Natural Sugars
            </div>
            <div className="text-xs text-stone-500 mt-1">Measured under sunlight refractor</div>
          </div>

          <div className="p-2">
            <div className="font-serif text-3xl sm:text-4xl font-extrabold text-[#0f2e22]">
              0%
            </div>
            <div className="text-xs uppercase tracking-wider text-amber-700 font-bold mt-1">
              Chemical Ripeners
            </div>
            <div className="text-xs text-stone-500 mt-1">Traditional straw-bed curing</div>
          </div>
        </div>
      </section>

      {/* Featured Mango Varieties */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3">
              <Leaf className="w-3.5 h-3.5" />
              <span>Living Collection</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Featured Mango Varieties
            </h2>
            <p className="text-stone-600 text-sm sm:text-base mt-2 max-w-xl">
              From the world-renowned Alphonso of the Konkan coast to the royal perfume of Dasheri, explore our signature cultivars.
            </p>
          </div>
          <button
            onClick={() => onNavigate('varieties')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-stone-100 hover:bg-[#0f2e22] text-stone-800 hover:text-white text-xs font-bold transition-all shadow-xs"
          >
            <span>View All Varieties ({varieties.length})</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {varieties.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8">
            <Leaf className="w-12 h-12 text-stone-300 mx-auto mb-3" />
            <h3 className="font-serif text-xl font-bold text-stone-700">
              Initializing Varieties Collection
            </h3>
            <p className="text-xs text-stone-500 max-w-md mx-auto mt-1 mb-4">
              The live Firestore collection is being synchronized. You can also populate sample cultivars via the Admin Console.
            </p>
            <button
              onClick={() => onNavigate('admin-login')}
              className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold"
            >
              Open Admin Settings
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVarieties.map((variety) => (
              <VarietyCard
                key={variety.id || variety.slug}
                variety={variety}
                onSelect={onSelectVariety}
              />
            ))}
          </div>
        )}
      </section>

      {/* The Orchard Story Section */}
      <section className="bg-[#f4efe4] py-20 border-y border-stone-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-4/5 border-4 border-white">
                <img
                  src={
                    storyContent?.imageUrl ||
                    'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop'
                  }
                  alt="Park Mango Orchard Heritage"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                    Heritage Tree Canopy
                  </span>
                  <h4 className="font-serif text-xl font-bold mt-1">
                    Century-Old Grafted Lineages
                  </h4>
                </div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-4 bg-white p-4 rounded-2xl shadow-xl border border-stone-200 max-w-xs hidden sm:block">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold">
                    <Heart className="w-5 h-5 fill-emerald-800 text-emerald-800" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-stone-900">Arboriculture Care</div>
                    <div className="text-[11px] text-stone-500">Every tree individually mapped</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/70 px-3 py-1 rounded-full">
                <Sun className="w-3.5 h-3.5 text-amber-600" />
                <span>Our Orchard Philosophy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0f2e22] leading-tight">
                {storyContent?.heading || 'Generations of Arboriculture & Pure Soil Wisdom'}
              </h2>
              <p className="text-stone-700 leading-relaxed text-base">
                {storyContent?.description ||
                  'Park Mango was founded on a simple principle: to celebrate the botanical purity of Mangifera indica in its natural subtropical ecosystem. Spanning mineral-rich alluvial soil and blessed with coastal sea breezes, our grove harbors cultivars that have satisfied emperors, poets, and rural communities for hundreds of years.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                    <Droplet className="w-4 h-4 text-emerald-600" />
                    <span>Living Root Zone Soil</span>
                  </h4>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Rich mycorrhizal fungi and decomposed leaf mulch nurture the tree canopy without synthetic chemical fertilizers.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs">
                  <h4 className="font-bold text-stone-900 text-sm flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-600" />
                    <span>Canopy Solar Exposure</span>
                  </h4>
                  <p className="text-xs text-stone-600 mt-1.5 leading-relaxed">
                    Precision pruning ensures every fruit cluster receives filtered morning sunlight, producing intense anthocyanin blush.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => onNavigate('about')}
                  className="px-6 py-3 rounded-2xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold transition-all shadow-md shadow-emerald-950/20 flex items-center gap-2"
                >
                  <span>Read Orchard History</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Harvest Season Calendar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 bg-amber-100/80 px-3 py-1 rounded-full mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Seasonal Harvest Phenology</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
            The Mango Seasons of Park Mango
          </h2>
          <p className="text-stone-600 text-sm mt-2">
            Different varieties mature according to distinct climatic windows throughout the warm subtropical cycle.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-stone-100 border border-stone-200">
            <button
              onClick={() => setActiveSeasonTab('early')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeSeasonTab === 'early'
                  ? 'bg-emerald-800 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Early Season (April – May)
            </button>
            <button
              onClick={() => setActiveSeasonTab('mid')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeSeasonTab === 'mid'
                  ? 'bg-amber-600 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Mid Season (May – June)
            </button>
            <button
              onClick={() => setActiveSeasonTab('late')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeSeasonTab === 'late'
                  ? 'bg-rose-700 text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Late Season (July – August)
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-md">
          {activeSeasonTab === 'early' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3">
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest">
                  First Sun Arrivals
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  The April Spring Flush
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Early season varieties ripen as the winter dry breeze gives way to the intense heat of spring. These cultivars are renowned for high aromatic monoterpenes and floral vibrancy.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-semibold border border-emerald-200">
                    Alphonso (Hapus)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-semibold border border-emerald-200">
                    Banganapalli
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-xs font-semibold border border-emerald-200">
                    Nam Dok Mai
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-16/10 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800&auto=format&fit=crop"
                  alt="Early Season Alphonso"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {activeSeasonTab === 'mid' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3">
                <span className="text-xs font-bold text-amber-800 uppercase tracking-widest">
                  Peak Solar Sweetness
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  The Golden Zenith of May & June
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  As ambient heat reaches peak intensity, trees concentrate natural fructose and sucrose. The flesh becomes decadent, buttery, and profoundly fragrant with deep saffron notes.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
                    Kesar (Gir Queen)
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
                    Dasheri
                  </span>
                  <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
                    Langra
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-16/10 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1605027990121-cbae9e0642df?q=80&w=800&auto=format&fit=crop"
                  alt="Mid Season Kesar"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {activeSeasonTab === 'late' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <div className="md:col-span-2 space-y-3">
                <span className="text-xs font-bold text-rose-800 uppercase tracking-widest">
                  Late Monsoon Nectars
                </span>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  The Syrupy Climax of July & August
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  Late cultivars are characterized by generous fruit size, high resistance to summer rainfall, and exceptionally sweet, syrupy nectar that marks the triumphant conclusion of the mango cycle.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-900 text-xs font-semibold border border-rose-200">
                    Chaunsa
                  </span>
                  <span className="px-3 py-1 rounded-full bg-rose-50 text-rose-900 text-xs font-semibold border border-rose-200">
                    Kent
                  </span>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden aspect-16/10 bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=800&auto=format&fit=crop"
                  alt="Late Season Chaunsa"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Botanical Anatomy Explorer */}
      <section className="bg-[#0f2e22] text-white py-20 rounded-3xl mx-4 sm:mx-6 lg:mx-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              Agronomic Science
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold mt-2 text-white">
              The Botanical Anatomy of a Mango
            </h2>
            <p className="text-stone-300 text-sm mt-3">
              Understanding the physiological layers that define texture, aroma, and mouthfeel across different varieties.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold mb-4">
                1
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Exocarp (Skin)</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Contains essential oil glands (lenticels) and waxy natural cutin bloom that prevents moisture loss and imparts distinct citrus or pine terpene scents.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold mb-4">
                2
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Mesocarp (Pulp)</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                The luscious edible tissue rich in beta-carotene, fructose, and organic citric/malic acids. Ranges from butter-smooth fiberless to juicy melting nectar.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold mb-4">
                3
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Endocarp (Stone)</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                The fibrous woody husk encasing the single cotyledon. Heirloom varieties like Dasheri feature extraordinarily flat, paper-thin stones, yielding 82%+ pulp.
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-xs hover:bg-white/10 transition-colors">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center font-bold mb-4">
                4
              </div>
              <h4 className="font-serif text-lg font-bold text-white mb-2">Volatile Aromas</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Over 270 distinct volatile aroma compounds identified across cultivars, including ocimene (floral), myrcene (earthy-sweet), and lactones (peach-like).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Visitor Invitation Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 rounded-3xl p-8 sm:p-12 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-100 bg-amber-800/40 px-3 py-1 rounded-full">
              Botanical Sanctuary Experience
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-extrabold">
              Walk Beneath the Mango Canopies
            </h2>
            <p className="text-amber-50 text-sm sm:text-base leading-relaxed">
              We welcome horticultural students, agricultural researchers, and mango enthusiasts for guided educational walks and varietal tastings during the spring harvest.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white text-stone-900 hover:bg-stone-100 text-xs font-bold shadow-lg transition-all"
            >
              Plan Your Orchard Visit
            </button>
            <button
              onClick={() => onNavigate('varieties')}
              className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-amber-900/40 hover:bg-amber-900/60 text-white text-xs font-bold border border-amber-300/40 transition-all"
            >
              Browse Full Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
