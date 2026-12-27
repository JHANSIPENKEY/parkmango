import React, { useState } from 'react';
import { Upload, Link as LinkIcon, Image as ImageIcon, X, Check, Sparkles } from 'lucide-react';

interface ImageUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectImage: (imageUrl: string) => void;
  currentImageUrl?: string;
  title?: string;
}

const PRESET_MANGO_PHOTOS = [
  {
    title: 'Golden Sliced Mango on Linen',
    url: 'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Cluster of Ripe Mangoes in Sunlight',
    url: 'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Saffron Mango with Green Leaves',
    url: 'https://images.unsplash.com/photo-1605027990121-cbae9e0642df?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Orchard Tree Branch with Fruit',
    url: 'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Elongated Golden Thai Mangoes',
    url: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Botanical Cross Section & Seed',
    url: 'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Freshly Picked Harvest Basket',
    url: 'https://images.unsplash.com/photo-1587393855524-087f83d95bc9?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Royal Large Golden Slices',
    url: 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Subtropical Crimson Blush Mango',
    url: 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Emerald Green Heritage Variety',
    url: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Sweet Golden Honey Pulp',
    url: 'https://images.unsplash.com/photo-1594282486552-05b4d80fbb9f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    title: 'Sunlit Orchard Canopy Landscape',
    url: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=1200&auto=format&fit=crop',
  },
];

export const ImageUploadModal: React.FC<ImageUploadModalProps> = ({
  isOpen,
  onClose,
  onSelectImage,
  currentImageUrl = '',
  title = 'Select Mango Photograph',
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'url' | 'presets'>('upload');
  const [urlInput, setUrlInput] = useState(currentImageUrl);
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl);
  const [fileError, setFileError] = useState<string | null>(null);
  const [processingFile, setProcessingFile] = useState(false);

  React.useEffect(() => {
    if (isOpen) {
      setUrlInput(currentImageUrl);
      setPreviewUrl(currentImageUrl);
      setFileError(null);
    }
  }, [isOpen, currentImageUrl]);

  if (!isOpen) return null;

  const compressImageDataUrl = (dataUrl: string, maxDim = 900, quality = 0.8): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width >= height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(dataUrl);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => resolve(dataUrl);
      img.src = dataUrl;
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setFileError('Please select a valid image file (JPEG, PNG, WEBP).');
      return;
    }

    if (file.size > 8 * 1024 * 1024) {
      setFileError('File size is too large (max 8MB).');
      return;
    }

    setProcessingFile(true);
    const reader = new FileReader();
    reader.onload = async () => {
      if (typeof reader.result === 'string') {
        const compressed = await compressImageDataUrl(reader.result);
        setPreviewUrl(compressed);
      }
      setProcessingFile(false);
    };
    reader.onerror = () => {
      setFileError('Could not read the selected image file.');
      setProcessingFile(false);
    };
    reader.readAsDataURL(file);
  };

  const handleApply = () => {
    if (previewUrl) {
      onSelectImage(previewUrl);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 shadow-2xl border border-stone-200 transform animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-stone-900">{title}</h3>
              <p className="text-xs text-stone-500">Upload, link, or choose from our botanical photo bank</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-stone-400 hover:text-stone-700 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Buttons */}
        <div className="flex items-center gap-2 pt-4 pb-3 border-b border-stone-100">
          <button
            onClick={() => setActiveTab('upload')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'upload'
                ? 'bg-[#0f2e22] text-white shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Upload File</span>
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'url'
                ? 'bg-[#0f2e22] text-white shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <LinkIcon className="w-3.5 h-3.5" />
            <span>Direct Photo URL</span>
          </button>
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'presets'
                ? 'bg-[#0f2e22] text-white shadow-xs'
                : 'text-stone-600 hover:bg-stone-100'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Orchard Photo Bank</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="py-4 overflow-y-auto flex-1">
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <label className="border-2 border-dashed border-stone-300 hover:border-amber-500 rounded-3xl p-8 flex flex-col items-center justify-center cursor-pointer bg-stone-50/60 hover:bg-amber-50/30 transition-all text-center">
                <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3 shadow-inner">
                  <Upload className="w-7 h-7" />
                </div>
                <span className="text-sm font-bold text-stone-800">
                  Click to select high-resolution photograph
                </span>
                <span className="text-xs text-stone-500 mt-1">
                  Supports PNG, JPG, WEBP up to 8MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>

              {processingFile && (
                <p className="text-xs text-amber-700 font-semibold bg-amber-50 p-2.5 rounded-xl">
                  Optimizing image for display...
                </p>
              )}

              {fileError && (
                <p className="text-xs text-rose-600 font-semibold bg-rose-50 p-2.5 rounded-xl">
                  {fileError}
                </p>
              )}
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-stone-700 mb-1.5">
                  Web Image URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={urlInput}
                    onChange={(e) => {
                      setUrlInput(e.target.value);
                      setPreviewUrl(e.target.value);
                    }}
                    placeholder="https://images.unsplash.com/photo-..."
                    className="flex-1 px-4 py-2.5 rounded-xl border border-stone-300 focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                  />
                  <button
                    onClick={() => setPreviewUrl(urlInput)}
                    className="px-4 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold"
                  >
                    Test Preview
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'presets' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {PRESET_MANGO_PHOTOS.map((item, idx) => {
                const isSelected = previewUrl === item.url;
                return (
                  <div
                    key={idx}
                    onClick={() => {
                      setPreviewUrl(item.url);
                      setUrlInput(item.url);
                    }}
                    className={`relative rounded-2xl overflow-hidden aspect-4/3 cursor-pointer group border-2 transition-all ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-400'
                        : 'border-transparent hover:border-stone-300'
                    }`}
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-2">
                      <span className="text-[11px] font-semibold text-white leading-tight line-clamp-1">
                        {item.title}
                      </span>
                    </div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Live Preview Section */}
          {previewUrl && (
            <div className="mt-5 pt-4 border-t border-stone-100">
              <span className="text-xs font-bold uppercase tracking-wider text-stone-500 block mb-2">
                Selected Photograph Preview:
              </span>
              <div className="relative rounded-2xl overflow-hidden aspect-16/9 max-h-56 bg-stone-100 border border-stone-200">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-stone-100">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-50 transition-colors"
          >
            Cancel
          </button>
          <button
            disabled={!previewUrl}
            onClick={handleApply}
            className="px-5 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all flex items-center gap-1.5"
          >
            <Check className="w-4 h-4" />
            <span>Apply Photograph</span>
          </button>
        </div>
      </div>
    </div>
  );
};
