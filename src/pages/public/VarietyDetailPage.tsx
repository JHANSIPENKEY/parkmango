import React, { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Sparkles,
  Palette,
  Layers,
  Utensils,
  Share2,
  Check,
  Edit,
  Leaf,
  Info,
  Maximize2,
  X
} from 'lucide-react';
import { MangoVariety } from '../../types/mango';
import { SeasonBadge } from '../../components/varieties/SeasonBadge';
import { useAuth } from '../../context/AuthContext';

interface VarietyDetailPageProps {
  variety: MangoVariety;
  allVarieties: MangoVariety[];
  onBack: () => void;
  onSelectVariety: (variety: MangoVariety) => void;
  onEditVariety?: (variety: MangoVariety) => void;
}

export const VarietyDetailPage: React.FC<VarietyDetailPageProps> = ({
  variety,
  allVarieties,
  onBack,
  onSelectVariety,
  onEditVariety,
}) => {
  const { isAdmin } = useAuth();
  const [selectedPhoto, setSelectedPhoto] = useState<string>(
    variety.mainImageUrl || 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200'
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Combine main image and additional gallery images without duplicates
  const allPhotos = [
    variety.mainImageUrl,
    ...(variety.galleryImages || []),
  ].filter((img, idx, arr) => img && arr.indexOf(img) === idx);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  // Find 3 other related varieties
  const relatedVarieties = allVarieties
    .filter((v) => (v.id || v.slug) !== (variety.id || variety.slug))
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Top Breadcrumb & Action bar */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-50 text-xs font-bold shadow-2xs transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Varieties Archive</span>
        </button>

        <div className="flex items-center gap-2">
          {isAdmin && onEditVariety && (
            <button
              onClick={() => onEditVariety(variety)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold shadow-xs transition-all"
            >
              <Edit className="w-3.5 h-3.5" />
              <span>Edit Variety</span>
            </button>
          )}

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-bold transition-colors"
            title="Share this botanical record"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copied!' : 'Share Profile'}</span>
          </button>
        </div>
      </div>

      {/* Main Showcase Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Photo Gallery Column */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative rounded-3xl overflow-hidden aspect-4/3 bg-stone-100 border border-stone-200/90 shadow-xl group">
            <img
              src={selectedPhoto}
              alt={variety.varietyName}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
            />
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-4 right-4 p-2.5 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all shadow-md"
              title="Expand photo view"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <div className="absolute top-4 left-4">
              <SeasonBadge season={variety.season || 'Seasonal'} />
            </div>
            {variety.brixSweetness && (
              <div className="absolute top-4 right-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/95 text-amber-800 shadow-md backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
                  <span>{variety.brixSweetness}° Brix Sweetness</span>
                </span>
              </div>
            )}
          </div>

          {/* Thumbnails list */}
          {allPhotos.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {allPhotos.map((photo, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPhoto(photo)}
                  className={`relative rounded-2xl overflow-hidden w-20 h-20 shrink-0 border-2 transition-all ${
                    selectedPhoto === photo
                      ? 'border-amber-500 ring-2 ring-amber-400 scale-102 shadow-md'
                      : 'border-stone-200 hover:border-stone-300 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={photo}
                    alt={`Thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Botanical Identity Column */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full w-max mb-3">
              <Leaf className="w-3.5 h-3.5" />
              <span>Orchard Botanical Record</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-extrabold text-[#0f2e22] tracking-tight">
              {variety.varietyName}
            </h1>
            {variety.scientificName && (
              <p className="text-sm italic font-serif text-stone-500 mt-1">
                {variety.scientificName}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2 text-stone-600 text-sm font-semibold">
            <MapPin className="w-4 h-4 text-amber-600" />
            <span>Geographic Origin: </span>
            <span className="text-stone-900 font-bold">{variety.origin || 'Orchard Heritage'}</span>
          </div>

          <p className="text-stone-700 text-base leading-relaxed font-sans bg-amber-50/50 p-4 rounded-2xl border border-amber-100">
            {variety.shortDescription}
          </p>

          {/* Sensory Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-700 uppercase tracking-wide mb-1">
                <Utensils className="w-3.5 h-3.5" />
                <span>Taste & Flavour</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {variety.taste || 'Rich, floral and honeyed.'}
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 uppercase tracking-wide mb-1">
                <Palette className="w-3.5 h-3.5" />
                <span>Colour & Appearance</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {variety.colour || 'Golden yellow skin with saffron-tinted pulp.'}
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-stone-700 uppercase tracking-wide mb-1">
                <Layers className="w-3.5 h-3.5" />
                <span>Pulp Texture</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {variety.texture || 'Fiberless, silky and velvety.'}
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold text-rose-700 uppercase tracking-wide mb-1">
                <Calendar className="w-3.5 h-3.5" />
                <span>Harvest Window</span>
              </div>
              <p className="text-xs text-stone-700 leading-relaxed font-medium">
                {variety.season || 'Mid Season Peak'}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Full Botanical Profile Narrative */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-stone-200/90 shadow-sm space-y-8">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0f2e22] mb-4">
            Botanical & Historical Narrative
          </h2>
          <div className="prose max-w-none text-stone-700 leading-relaxed space-y-4 text-base">
            {variety.fullDescription ? (
              variety.fullDescription.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))
            ) : (
              <p>{variety.shortDescription}</p>
            )}
          </div>
        </div>

        {/* Agronomic & Tree Characteristics */}
        {variety.characteristics && (
          <div className="pt-6 border-t border-stone-100">
            <h3 className="font-serif text-xl font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Leaf className="w-5 h-5 text-emerald-700" />
              <span>Agronomic & Tree Canopy Characteristics</span>
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed bg-stone-50 p-4 rounded-2xl border border-stone-100">
              {variety.characteristics}
            </p>
          </div>
        )}

        {/* Special Distinctions */}
        {variety.specialFeatures && (
          <div className="pt-6 border-t border-stone-100">
            <h3 className="font-serif text-xl font-bold text-stone-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500 fill-amber-400" />
              <span>Special Distinctions & Cultural Heritage</span>
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed bg-amber-50/60 p-4 rounded-2xl border border-amber-100">
              {variety.specialFeatures}
            </p>
          </div>
        )}

        {/* Dynamic Custom Sections (Added by Admin in Firestore) */}
        {variety.customSections && variety.customSections.length > 0 && (
          <div className="pt-6 border-t border-stone-100 space-y-6">
            <h3 className="font-serif text-xl font-bold text-stone-900 flex items-center gap-2">
              <Info className="w-5 h-5 text-[#0f2e22]" />
              <span>Additional Horticultural Documentation</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {variety.customSections
                .sort((a, b) => a.order - b.order)
                .map((sec) => (
                  <div
                    key={sec.id}
                    className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2"
                  >
                    <h4 className="font-bold text-stone-900 text-sm">{sec.title}</h4>
                    <p className="text-stone-600 text-xs leading-relaxed whitespace-pre-line">
                      {sec.content}
                    </p>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Additional Orchard Gallery Photos */}
      {variety.galleryImages && variety.galleryImages.length > 0 && (
        <div className="space-y-6">
          <h3 className="font-serif text-2xl font-bold text-stone-900">
            Orchard Photo Archive: {variety.varietyName}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {variety.galleryImages.map((img, idx) => (
              <div
                key={idx}
                onClick={() => {
                  setSelectedPhoto(img);
                  setLightboxOpen(true);
                }}
                className="group relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer border border-stone-200 shadow-2xs hover:shadow-lg transition-all"
              >
                <img
                  src={img}
                  alt={`${variety.varietyName} photo ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                  <Maximize2 className="w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Neighboring / Related Varieties */}
      {relatedVarieties.length > 0 && (
        <div className="pt-10 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-bold text-stone-900">
              Explore Neighboring Varieties in the Orchard
            </h3>
            <button
              onClick={onBack}
              className="text-xs font-bold text-emerald-800 hover:text-amber-700"
            >
              See All Catalog &rarr;
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedVarieties.map((rel) => (
              <div
                key={rel.id || rel.slug}
                onClick={() => onSelectVariety(rel)}
                className="group bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-md transition-all cursor-pointer flex flex-col"
              >
                <div className="aspect-16/10 overflow-hidden bg-stone-100">
                  <img
                    src={rel.mainImageUrl}
                    alt={rel.varietyName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-serif font-bold text-stone-900 group-hover:text-emerald-800 transition-colors">
                      {rel.varietyName}
                    </h4>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-1">{rel.origin}</p>
                  </div>
                  <div className="mt-3 text-[11px] font-bold text-amber-700">
                    View Botanical Details &rarr;
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md cursor-pointer animate-in fade-in duration-200"
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedPhoto}
            alt={variety.varietyName}
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}
    </div>
  );
};
