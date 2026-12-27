import React, { useState, useMemo } from 'react';
import { Search, Filter, Sparkles, X, SlidersHorizontal, RefreshCw } from 'lucide-react';
import { MangoVariety } from '../../types/mango';
import { VarietyCard } from '../../components/varieties/VarietyCard';

interface VarietiesPageProps {
  varieties: MangoVariety[];
  loading: boolean;
  initialQuery?: string;
  onSelectVariety: (variety: MangoVariety) => void;
}

export const VarietiesPage: React.FC<VarietiesPageProps> = ({
  varieties,
  loading,
  initialQuery = '',
  onSelectVariety,
}) => {
  const [search, setSearch] = useState(initialQuery);
  const [selectedSeason, setSelectedSeason] = useState<string>('all');
  const [selectedFlavor, setSelectedFlavor] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'brix' | 'season'>('name');

  const filteredVarieties = useMemo(() => {
    return varieties
      .filter((v) => {
        // Search term check
        const q = search.toLowerCase().trim();
        const matchesSearch =
          !q ||
          v.varietyName.toLowerCase().includes(q) ||
          v.origin?.toLowerCase().includes(q) ||
          v.taste?.toLowerCase().includes(q) ||
          v.shortDescription?.toLowerCase().includes(q) ||
          v.characteristics?.toLowerCase().includes(q);

        // Season filter
        const matchesSeason =
          selectedSeason === 'all' ||
          (v.season && v.season.toLowerCase().includes(selectedSeason.toLowerCase()));

        // Flavor profile filter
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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0d281e] text-white p-8 sm:p-12 shadow-xl border border-emerald-900/60">
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Documented Cultivars & Taxonomies</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            The Living Mango Varieties Archive
          </h1>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Every mango variety in our orchard possesses distinct botanical characteristics, genetic lineage, aromatic complexity, and culinary heritage. Explore our live database below.
          </p>
        </div>
        <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-20 pointer-events-none hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800"
            alt="Mango Orchard"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Filter and Search Controls Bar */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-stone-200/90 space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by variety name, origin, aroma, or flavor notes..."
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

          {/* Quick Filters Group */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Season Selector */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
              <Filter className="w-3.5 h-3.5 text-emerald-700" />
              <span>Season:</span>
              <select
                value={selectedSeason}
                onChange={(e) => setSelectedSeason(e.target.value)}
                className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
              >
                <option value="all">All Seasons</option>
                <option value="early">Early Season (April–May)</option>
                <option value="mid">Mid Season (May–June)</option>
                <option value="late">Late Season (July–Aug)</option>
                <option value="year">Year-Round / Spring</option>
              </select>
            </div>

            {/* Flavor Profile Selector */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              <span>Flavor:</span>
              <select
                value={selectedFlavor}
                onChange={(e) => setSelectedFlavor(e.target.value)}
                className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
              >
                <option value="all">All Flavors</option>
                <option value="saffron">Saffron & Honey</option>
                <option value="sweet">Rich Sweetness</option>
                <option value="floral">Floral & Muscat</option>
                <option value="citrus">Citrus Sub-Acid</option>
              </select>
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
              >
                <option value="name">Name (A-Z)</option>
                <option value="brix">Sweetness (°Brix)</option>
                <option value="season">Season Period</option>
              </select>
            </div>

            {isFiltered && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-stone-600 hover:text-stone-900 bg-stone-100 hover:bg-stone-200 transition-colors"
                title="Reset all filters"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Results Counter and Active Chips */}
        <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-100">
          <div>
            Showing <strong className="text-stone-900">{filteredVarieties.length}</strong> of{' '}
            {varieties.length} documented mango varieties
          </div>
          {isFiltered && (
            <div className="flex items-center gap-2">
              <span className="text-amber-700 font-medium">Filter active</span>
            </div>
          )}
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
            No mango varieties match your active search criteria. Try modifying your search keywords or resetting the season filter.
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
  );
};
