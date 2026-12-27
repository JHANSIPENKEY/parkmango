import React, { useState } from 'react';
import {
  Image,
  Upload,
  Copy,
  Check,
  Maximize2,
  Trash2,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { MangoVariety } from '../../types/mango';
import { ImageUploadModal } from '../../components/common/ImageUploadModal';

interface ImageGalleryPageProps {
  varieties: MangoVariety[];
}

export const ImageGalleryPage: React.FC<ImageGalleryPageProps> = ({ varieties }) => {
  const [modalOpen, setModalOpen] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [customPhotos, setCustomPhotos] = useState<string[]>([]);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  // Extract all images used across varieties
  const varietyPhotos: { url: string; varietyName: string; isMain: boolean }[] = [];
  varieties.forEach((v) => {
    if (v.mainImageUrl) {
      varietyPhotos.push({ url: v.mainImageUrl, varietyName: v.varietyName, isMain: true });
    }
    if (v.galleryImages) {
      v.galleryImages.forEach((url) => {
        if (url !== v.mainImageUrl) {
          varietyPhotos.push({ url, varietyName: v.varietyName, isMain: false });
        }
      });
    }
  });

  const handleCopy = (url: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url);
      setCopiedUrl(url);
      setTimeout(() => setCopiedUrl(null), 2500);
    }
  };

  const handleAddCustomPhoto = (url: string) => {
    if (!customPhotos.includes(url)) {
      setCustomPhotos([url, ...customPhotos]);
    }
  };

  const handleDeleteCustomPhoto = (index: number) => {
    const updated = [...customPhotos];
    updated.splice(index, 1);
    setCustomPhotos(updated);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl font-extrabold text-[#0f2e22]">
            Image Asset Library
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            Central repository of all high-resolution mango photography across the catalog.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer"
        >
          <Upload className="w-4 h-4 text-amber-400" />
          <span>Upload / Link Photograph</span>
        </button>
      </div>

      {/* Uploaded / Custom Library */}
      {customPhotos.length > 0 && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-4">
          <h2 className="font-serif text-lg font-bold text-stone-900">
            Recently Added Photographs ({customPhotos.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
            {customPhotos.map((url, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden aspect-square bg-stone-100 border border-stone-200 shadow-2xs"
              >
                <img src={url} alt="Custom upload" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                  <div className="flex items-center justify-end">
                    <button
                      onClick={() => handleDeleteCustomPhoto(idx)}
                      className="p-1 rounded bg-rose-600 text-white"
                      title="Delete from list"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => handleCopy(url)}
                      className="px-2 py-1 rounded bg-white text-stone-900 text-[10px] font-bold"
                    >
                      {copiedUrl === url ? 'Copied!' : 'Copy URL'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active Variety Photographs */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-serif text-xl font-bold text-stone-900">
              Photographs in Active Use ({varietyPhotos.length})
            </h2>
            <p className="text-xs text-stone-500">
              Images currently linked to variety cards, headers, and galleries.
            </p>
          </div>
        </div>

        {varietyPhotos.length === 0 ? (
          <div className="text-center py-16 p-6 space-y-2">
            <Image className="w-12 h-12 text-stone-300 mx-auto" />
            <div className="text-xs text-stone-500">No images linked to varieties yet.</div>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {varietyPhotos.map((item, idx) => (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-2xs flex flex-col"
              >
                <div className="relative aspect-4/3 overflow-hidden bg-stone-100">
                  <img
                    src={item.url}
                    alt={item.varietyName}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-300"
                  />
                  {item.isMain && (
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-amber-500 text-stone-950 font-bold text-[10px] uppercase shadow-xs">
                      Main Photo
                    </div>
                  )}
                  <button
                    onClick={() => setSelectedPhoto(item.url)}
                    className="absolute bottom-2 right-2 p-1.5 rounded-lg bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    title="Zoom photo"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3 flex items-center justify-between gap-2 border-t border-stone-100">
                  <div className="truncate">
                    <span className="font-serif text-xs font-bold text-stone-900 truncate block">
                      {item.varietyName}
                    </span>
                    <span className="text-[10px] text-stone-400 truncate block">
                      {item.url.slice(0, 30)}...
                    </span>
                  </div>

                  <button
                    onClick={() => handleCopy(item.url)}
                    className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors shrink-0"
                    title="Copy Image URL to clipboard"
                  >
                    {copiedUrl === item.url ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selectedPhoto && (
        <div
          onClick={() => setSelectedPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md cursor-pointer animate-in fade-in duration-150"
        >
          <img
            src={selectedPhoto}
            alt="Enlarged preview"
            className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
          />
        </div>
      )}

      {/* Upload Modal */}
      <ImageUploadModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSelectImage={handleAddCustomPhoto}
        title="Add Image to Gallery"
      />
    </div>
  );
};
