import React from 'react';
import { MapPin, ArrowRight, Sparkles, Droplets } from 'lucide-react';
import { MangoVariety } from '../../types/mango';
import { SeasonBadge } from './SeasonBadge';

interface VarietyCardProps {
  variety: MangoVariety;
  onSelect: (variety: MangoVariety) => void;
}

export const VarietyCard: React.FC<VarietyCardProps> = ({ variety, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(variety)}
      className="group relative bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col cursor-pointer"
    >
      {/* Mango Photograph with Badges */}
      <div className="relative aspect-4/3 w-full overflow-hidden bg-stone-100">
        <img
          src={variety.mainImageUrl || 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800'}
          alt={variety.varietyName}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-500"
          onError={(e) => {
            // Fallback image if broken URL
            (e.target as HTMLImageElement).src =
              'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=800';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity" />

        {/* Top Floating Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
          <SeasonBadge season={variety.season || 'Seasonal'} />
          {variety.brixSweetness && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold bg-white/95 text-amber-700 shadow-xs backdrop-blur-xs">
              <Sparkles className="w-3 h-3 text-amber-500 fill-amber-400" />
              <span>{variety.brixSweetness}° Brix</span>
            </span>
          )}
        </div>

        {/* Bottom Origin Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-white text-xs font-medium drop-shadow-md">
          <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">{variety.origin || 'Orchard Heritage'}</span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <h3 className="font-serif text-xl font-bold text-stone-900 group-hover:text-emerald-900 transition-colors">
              {variety.varietyName}
            </h3>
          </div>

          {variety.scientificName && (
            <p className="text-xs italic text-stone-500 mb-2.5">
              {variety.scientificName}
            </p>
          )}

          <p className="text-stone-600 text-sm line-clamp-2 leading-relaxed mb-4">
            {variety.shortDescription}
          </p>

          {/* Quick Sensory Notes */}
          <div className="space-y-1.5 text-xs text-stone-600 bg-stone-50/80 rounded-2xl p-3 border border-stone-100">
            {variety.taste && (
              <div className="flex items-center gap-2">
                <span className="font-semibold text-stone-700 w-14 shrink-0">Taste:</span>
                <span className="truncate text-stone-600">{variety.taste}</span>
              </div>
            )}
            {variety.texture && (
              <div className="flex items-center gap-2">
                <span className="font-semibold text-stone-700 w-14 shrink-0">Texture:</span>
                <span className="truncate text-stone-600">{variety.texture}</span>
              </div>
            )}
          </div>
        </div>

        {/* Card CTA */}
        <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between text-xs font-bold text-emerald-800 group-hover:text-amber-600 transition-colors">
          <span className="flex items-center gap-1">
            <Droplets className="w-3.5 h-3.5 text-amber-500" />
            <span>Botanical Profile</span>
          </span>
          <span className="flex items-center gap-1 underline-offset-4 group-hover:underline">
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
          </span>
        </div>
      </div>
    </div>
  );
};
