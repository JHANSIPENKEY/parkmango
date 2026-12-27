import React, { useState, useMemo } from 'react';
import {
  Search,
  PlusCircle,
  Edit,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
  Filter,
  Layers,
  MapPin,
  Calendar
} from 'lucide-react';
import { MangoVariety } from '../../types/mango';
import { ConfirmationModal } from '../../components/common/ConfirmationModal';

interface ManageVarietiesPageProps {
  varieties: MangoVariety[];
  onAddNew: () => void;
  onEditVariety: (variety: MangoVariety) => void;
  onDeleteVariety: (id: string) => Promise<void>;
  onTogglePublish: (id: string, currentStatus: boolean) => Promise<void>;
  onPreviewVariety: (variety: MangoVariety) => void;
}

export const ManageVarietiesPage: React.FC<ManageVarietiesPageProps> = ({
  varieties,
  onAddNew,
  onEditVariety,
  onDeleteVariety,
  onTogglePublish,
  onPreviewVariety,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [varietyToDelete, setVarietyToDelete] = useState<MangoVariety | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const filtered = useMemo(() => {
    return varieties.filter((v) => {
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        v.varietyName.toLowerCase().includes(q) ||
        v.origin?.toLowerCase().includes(q) ||
        v.season?.toLowerCase().includes(q);

      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'published' && v.isPublished) ||
        (statusFilter === 'draft' && !v.isPublished);

      return matchesSearch && matchesStatus;
    });
  }, [varieties, search, statusFilter]);

  const confirmDelete = async () => {
    if (!varietyToDelete?.id) return;
    setIsDeleting(true);
    try {
      await onDeleteVariety(varietyToDelete.id);
      setVarietyToDelete(null);
    } catch (e) {
      console.error('Failed to delete variety:', e);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-[#0f2e22]">
            Manage Mango Varieties
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Publish, edit botanical descriptions, upload photography, or remove varieties.
          </p>
        </div>
        <button
          onClick={onAddNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer"
        >
          <PlusCircle className="w-4 h-4 text-amber-400" />
          <span>Add New Variety</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-stone-200/90 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by variety name or origin..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 bg-stone-50 px-3 py-2 rounded-xl border border-stone-200 w-full sm:w-auto">
            <Filter className="w-3.5 h-3.5 text-emerald-800" />
            <span>Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="bg-transparent font-bold text-stone-900 focus:outline-none cursor-pointer"
            >
              <option value="all">All Varieties ({varieties.length})</option>
              <option value="published">
                Published Only ({varieties.filter((v) => v.isPublished).length})
              </option>
              <option value="draft">
                Drafts Only ({varieties.filter((v) => !v.isPublished).length})
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Varieties Table */}
      <div className="bg-white rounded-3xl border border-stone-200/90 shadow-2xs overflow-hidden">
        {filtered.length === 0 ? (
          <div className="text-center py-16 p-6 space-y-3">
            <Layers className="w-12 h-12 text-stone-300 mx-auto" />
            <h3 className="font-serif text-lg font-bold text-stone-700">No Varieties Match</h3>
            <p className="text-xs text-stone-500 max-w-sm mx-auto">
              No varieties matched the selected filters. Try searching with different terms.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-stone-100 bg-stone-50/60 text-stone-500 font-bold uppercase tracking-wider">
                  <th className="py-3.5 pl-6">Photograph & Name</th>
                  <th className="py-3.5 px-4">Origin</th>
                  <th className="py-3.5 px-4">Season</th>
                  <th className="py-3.5 px-4">Sections</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 pr-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map((variety) => (
                  <tr key={variety.id || variety.slug} className="hover:bg-amber-50/30 transition-colors">
                    {/* Photograph & Name */}
                    <td className="py-4 pl-6">
                      <div className="flex items-center gap-3.5">
                        <img
                          src={variety.mainImageUrl}
                          alt={variety.varietyName}
                          className="w-14 h-14 rounded-2xl object-cover border border-stone-200 shrink-0 shadow-2xs"
                        />
                        <div>
                          <div className="font-serif font-bold text-stone-900 text-sm">
                            {variety.varietyName}
                          </div>
                          {variety.scientificName && (
                            <div className="text-[11px] text-stone-400 italic">
                              {variety.scientificName}
                            </div>
                          )}
                          <div className="text-[11px] text-stone-500 truncate max-w-xs mt-0.5">
                            {variety.shortDescription}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Origin */}
                    <td className="py-4 px-4 text-stone-600 font-medium">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span className="truncate max-w-[150px]">{variety.origin || 'Orchard'}</span>
                      </div>
                    </td>

                    {/* Season */}
                    <td className="py-4 px-4 text-stone-600 font-medium">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        <span>{variety.season || 'Seasonal'}</span>
                      </div>
                    </td>

                    {/* Custom Sections count */}
                    <td className="py-4 px-4 text-stone-600">
                      <span className="px-2.5 py-1 rounded-lg bg-stone-100 font-semibold text-[11px]">
                        {variety.customSections?.length || 0} sub-sections
                      </span>
                    </td>

                    {/* Status Toggle */}
                    <td className="py-4 px-4">
                      <button
                        onClick={() =>
                          variety.id && onTogglePublish(variety.id, !variety.isPublished)
                        }
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                          variety.isPublished
                            ? 'bg-emerald-100 text-emerald-900 border-emerald-300 hover:bg-emerald-200'
                            : 'bg-stone-100 text-stone-600 border-stone-300 hover:bg-stone-200'
                        }`}
                        title="Click to toggle publish status"
                      >
                        {variety.isPublished ? (
                          <>
                            <CheckCircle className="w-3 h-3 text-emerald-700" />
                            <span>Published</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3 text-stone-500" />
                            <span>Draft</span>
                          </>
                        )}
                      </button>
                    </td>

                    {/* Action buttons */}
                    <td className="py-4 pr-6 text-right space-x-1.5">
                      <button
                        onClick={() => onPreviewVariety(variety)}
                        className="p-2 rounded-xl text-stone-600 hover:text-emerald-800 hover:bg-emerald-50 transition-colors"
                        title="Preview Public View"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onEditVariety(variety)}
                        className="p-2 rounded-xl text-stone-600 hover:text-amber-700 hover:bg-amber-50 transition-colors"
                        title="Edit Variety"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setVarietyToDelete(variety)}
                        className="p-2 rounded-xl text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                        title="Delete Variety"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={!!varietyToDelete}
        title="Delete Mango Variety?"
        message={`Are you sure you want to permanently delete "${varietyToDelete?.varietyName}" from the Park Mango database? This action cannot be undone.`}
        confirmLabel={isDeleting ? 'Deleting...' : 'Delete Variety'}
        isDestructive={true}
        onConfirm={confirmDelete}
        onCancel={() => setVarietyToDelete(null)}
      />
    </div>
  );
};
