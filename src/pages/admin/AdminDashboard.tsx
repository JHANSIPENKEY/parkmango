import React from 'react';
import {
  Layers,
  CheckCircle,
  Clock,
  PlusCircle,
  Eye,
  Edit,
  Sparkles,
  ArrowRight,
  Database
} from 'lucide-react';
import { MangoVariety } from '../../types/mango';

interface AdminDashboardProps {
  varieties: MangoVariety[];
  onNavigateTab: (tab: string, param?: any) => void;
  onEditVariety: (variety: MangoVariety) => void;
  onTogglePublish: (id: string, currentStatus: boolean) => void;
  onSeedData: () => void;
  seeding: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  varieties,
  onNavigateTab,
  onEditVariety,
  onTogglePublish,
  onSeedData,
  seeding,
}) => {
  const totalVarieties = varieties.length;
  const publishedCount = varieties.filter((v) => v.isPublished).length;
  const draftCount = varieties.filter((v) => !v.isPublished).length;
  const recentlyUpdated = varieties.slice(0, 6);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Top Welcome Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-[#0f2e22]">
            Orchard Curation Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Real-time management for Park Mango botanical cultivars and public showcase.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {totalVarieties === 0 && (
            <button
              onClick={onSeedData}
              disabled={seeding}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Database className="w-4 h-4" />
              <span>{seeding ? 'Seeding Database...' : 'Seed Sample Varieties'}</span>
            </button>
          )}

          <button
            onClick={() => onNavigateTab('add-variety')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4 text-amber-400" />
            <span>Add New Variety</span>
          </button>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Total Cultivars
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#0f2e22] flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div className="font-serif text-3xl font-extrabold text-[#0f2e22]">
            {totalVarieties}
          </div>
          <div className="text-[11px] text-stone-500">All registered varieties in database</div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-800">
              Published Live
            </span>
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="font-serif text-3xl font-extrabold text-emerald-800">
            {publishedCount}
          </div>
          <div className="text-[11px] text-stone-500">Visible on the public showcase</div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
              Drafts / In Review
            </span>
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="font-serif text-3xl font-extrabold text-amber-700">
            {draftCount}
          </div>
          <div className="text-[11px] text-stone-500">Unpublished or pending documentation</div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-stone-200/90 shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
              Orchard Health
            </span>
            <div className="w-10 h-10 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
          </div>
          <div className="font-serif text-3xl font-extrabold text-stone-900">
            100%
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold">Real-time sync active</div>
        </div>
      </div>

      {/* Recently Updated Varieties Section */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Recently Updated Varieties
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Instant controls to review, modify, or publish entries.
            </p>
          </div>
          <button
            onClick={() => onNavigateTab('manage-varieties')}
            className="text-xs font-bold text-emerald-800 hover:text-amber-700 flex items-center gap-1"
          >
            <span>View All ({totalVarieties})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {varieties.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-stone-200 rounded-3xl p-6 space-y-3">
            <Layers className="w-10 h-10 text-stone-300 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-stone-700">
              No Mango Varieties Yet
            </h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              Populate the database with 8 authentic heirloom varieties or create your first record from scratch.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                onClick={onSeedData}
                disabled={seeding}
                className="px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-bold"
              >
                Seed Initial 8 Varieties
              </button>
              <button
                onClick={() => onNavigateTab('add-variety')}
                className="px-4 py-2 rounded-xl bg-[#0f2e22] text-white text-xs font-bold"
              >
                Create New Variety
              </button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-100 text-stone-400 font-bold uppercase tracking-wider">
                  <th className="pb-3 pl-2">Variety</th>
                  <th className="pb-3">Origin</th>
                  <th className="pb-3">Season</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3 text-right pr-2">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {recentlyUpdated.map((variety) => (
                  <tr key={variety.id || variety.slug} className="hover:bg-stone-50/80 transition-colors">
                    <td className="py-3.5 pl-2">
                      <div className="flex items-center gap-3">
                        <img
                          src={variety.mainImageUrl}
                          alt={variety.varietyName}
                          className="w-11 h-11 rounded-xl object-cover border border-stone-200 shrink-0"
                        />
                        <div>
                          <div className="font-bold text-stone-900 text-sm">
                            {variety.varietyName}
                          </div>
                          <div className="text-[11px] text-stone-400 truncate max-w-xs">
                            {variety.shortDescription}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 text-stone-600 font-medium">{variety.origin}</td>
                    <td className="py-3.5 text-stone-600 font-medium">{variety.season}</td>
                    <td className="py-3.5">
                      <button
                        onClick={() =>
                          variety.id && onTogglePublish(variety.id, !variety.isPublished)
                        }
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border transition-colors cursor-pointer ${
                          variety.isPublished
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200'
                            : 'bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200'
                        }`}
                        title="Click to toggle publish status"
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            variety.isPublished ? 'bg-emerald-600' : 'bg-stone-400'
                          }`}
                        />
                        <span>{variety.isPublished ? 'Published' : 'Draft'}</span>
                      </button>
                    </td>
                    <td className="py-3.5 text-right pr-2 space-x-2">
                      <button
                        onClick={() => onEditVariety(variety)}
                        className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition-colors"
                        title="Edit variety"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Links Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div
          onClick={() => onNavigateTab('add-variety')}
          className="p-6 rounded-3xl bg-emerald-950 text-white cursor-pointer hover:bg-emerald-900 transition-all border border-emerald-900 space-y-2"
        >
          <PlusCircle className="w-6 h-6 text-amber-400" />
          <h3 className="font-serif text-lg font-bold">Document New Variety</h3>
          <p className="text-xs text-stone-300 leading-relaxed">
            Register botanical traits, upload multi-angle photography, and add custom content sections.
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('content')}
          className="p-6 rounded-3xl bg-white border border-stone-200 cursor-pointer hover:shadow-md transition-all space-y-2"
        >
          <Eye className="w-6 h-6 text-emerald-800" />
          <h3 className="font-serif text-lg font-bold text-stone-900">Manage Website Copy</h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Update the homepage hero banner, orchard story narrative, and mission statements.
          </p>
        </div>

        <div
          onClick={() => onNavigateTab('gallery')}
          className="p-6 rounded-3xl bg-white border border-stone-200 cursor-pointer hover:shadow-md transition-all space-y-2"
        >
          <Sparkles className="w-6 h-6 text-amber-600" />
          <h3 className="font-serif text-lg font-bold text-stone-900">Image Asset Library</h3>
          <p className="text-xs text-stone-600 leading-relaxed">
            Browse and manage all uploaded high-resolution mango orchard photographs.
          </p>
        </div>
      </div>
    </div>
  );
};
