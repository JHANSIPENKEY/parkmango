import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Eye,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Sparkles,
  Camera,
  Star,
  Check,
  AlertCircle
} from 'lucide-react';
import { MangoVariety, CustomSection } from '../../types/mango';
import { ImageUploadModal } from '../../components/common/ImageUploadModal';
import { VarietyDetailPage } from '../public/VarietyDetailPage';

interface VarietyFormPageProps {
  initialVariety?: MangoVariety | null;
  onSave: (varietyData: Omit<MangoVariety, 'id' | 'createdAt' | 'updatedAt'> & { id?: string }) => Promise<void>;
  onCancel: () => void;
  allVarieties: MangoVariety[];
}

export const VarietyFormPage: React.FC<VarietyFormPageProps> = ({
  initialVariety,
  onSave,
  onCancel,
  allVarieties,
}) => {
  const isEditing = !!initialVariety?.id;

  // Form states
  const [varietyName, setVarietyName] = useState(initialVariety?.varietyName || '');
  const [scientificName, setScientificName] = useState(initialVariety?.scientificName || '');
  const [slug, setSlug] = useState(initialVariety?.slug || '');
  const [shortDescription, setShortDescription] = useState(initialVariety?.shortDescription || '');
  const [fullDescription, setFullDescription] = useState(initialVariety?.fullDescription || '');
  const [origin, setOrigin] = useState(initialVariety?.origin || '');
  const [taste, setTaste] = useState(initialVariety?.taste || '');
  const [colour, setColour] = useState(initialVariety?.colour || '');
  const [texture, setTexture] = useState(initialVariety?.texture || '');
  const [season, setSeason] = useState(initialVariety?.season || 'Mid Season (May – June)');
  const [brixSweetness, setBrixSweetness] = useState<number | undefined>(initialVariety?.brixSweetness || 20);
  const [characteristics, setCharacteristics] = useState(initialVariety?.characteristics || '');
  const [specialFeatures, setSpecialFeatures] = useState(initialVariety?.specialFeatures || '');
  const [isPublished, setIsPublished] = useState<boolean>(initialVariety?.isPublished ?? true);

  // Photographs
  const [mainImageUrl, setMainImageUrl] = useState<string>(
    initialVariety?.mainImageUrl ||
      'https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=1200'
  );
  const [galleryImages, setGalleryImages] = useState<string[]>(
    initialVariety?.galleryImages || []
  );

  // Custom Sections
  const [customSections, setCustomSections] = useState<CustomSection[]>(
    initialVariety?.customSections || []
  );

  // Modals & UI states
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [photoTarget, setPhotoTarget] = useState<'main' | 'gallery'>('main');
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Auto-generate slug on name change if not manually modified
  const handleNameChange = (name: string) => {
    setVarietyName(name);
    if (!isEditing || !slug) {
      const generated = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
      setSlug(generated);
    }
  };

  // Custom section handlers
  const handleAddCustomSection = () => {
    const newSection: CustomSection = {
      id: `sec-${Date.now()}`,
      title: 'Horticultural Note',
      content: '',
      order: customSections.length + 1,
    };
    setCustomSections([...customSections, newSection]);
  };

  const handleUpdateSection = (id: string, field: 'title' | 'content', value: string) => {
    setCustomSections((prev) =>
      prev.map((sec) => (sec.id === id ? { ...sec, [field]: value } : sec))
    );
  };

  const handleDeleteSection = (id: string) => {
    setCustomSections((prev) => prev.filter((sec) => sec.id !== id));
  };

  const handleMoveSection = (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= customSections.length) return;

    const updated = [...customSections];
    const [moved] = updated.splice(index, 1);
    updated.splice(targetIndex, 0, moved);

    // Re-index order
    const reordered = updated.map((sec, i) => ({ ...sec, order: i + 1 }));
    setCustomSections(reordered);
  };

  // Gallery handlers
  const handleAddGalleryImage = (url: string) => {
    if (photoTarget === 'main') {
      setMainImageUrl(url);
    } else {
      if (!galleryImages.includes(url)) {
        setGalleryImages([...galleryImages, url]);
      }
    }
  };

  const handleSetAsMain = (url: string, index: number) => {
    const oldMain = mainImageUrl;
    setMainImageUrl(url);
    const updated = [...galleryImages];
    updated.splice(index, 1);
    if (oldMain && !updated.includes(oldMain)) {
      updated.unshift(oldMain);
    }
    setGalleryImages(updated);
  };

  const handleRemoveGalleryImage = (index: number) => {
    const updated = [...galleryImages];
    updated.splice(index, 1);
    setGalleryImages(updated);
  };

  const handleMoveGalleryImage = (index: number, direction: 'left' | 'right') => {
    const target = direction === 'left' ? index - 1 : index + 1;
    if (target < 0 || target >= galleryImages.length) return;
    const updated = [...galleryImages];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    setGalleryImages(updated);
  };

  // Build current variety object for preview or saving
  const currentVarietyData: MangoVariety = {
    ...(initialVariety?.id ? { id: initialVariety.id } : {}),
    varietyName: varietyName.trim(),
    ...(scientificName.trim() ? { scientificName: scientificName.trim() } : {}),
    slug: slug.trim(),
    shortDescription: shortDescription.trim(),
    fullDescription: fullDescription.trim(),
    origin: origin.trim(),
    taste: taste.trim(),
    colour: colour.trim(),
    texture: texture.trim(),
    season: season.trim(),
    ...(brixSweetness ? { brixSweetness: Number(brixSweetness) } : {}),
    characteristics: characteristics.trim(),
    specialFeatures: specialFeatures.trim(),
    mainImageUrl,
    galleryImages,
    customSections,
    isPublished,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!varietyName.trim()) {
      setErrorMessage('Variety name is required.');
      return;
    }
    if (!shortDescription.trim()) {
      setErrorMessage('A short description is required.');
      return;
    }
    if (!mainImageUrl.trim()) {
      setErrorMessage('Main photograph URL is required.');
      return;
    }

    setSaving(true);
    try {
      await onSave(currentVarietyData);
    } catch (err: any) {
      console.error('Failed to save variety:', err);
      setErrorMessage(err.message || 'Error occurred while saving to Firestore.');
      setSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-20">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-stone-200">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="p-2 rounded-xl bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-50 transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-extrabold text-[#0f2e22]">
              {isEditing ? `Edit Variety: ${initialVariety.varietyName}` : 'Add New Mango Variety'}
            </h1>
            <p className="text-xs text-stone-500 mt-0.5">
              Enter botanical properties, upload photography, and configure custom content sections.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setPreviewModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-stone-200 text-stone-700 hover:bg-stone-50 text-xs font-bold transition-all shadow-2xs"
          >
            <Eye className="w-4 h-4 text-emerald-800" />
            <span>Preview Public View</span>
          </button>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all cursor-pointer disabled:opacity-50"
          >
            <Save className="w-4 h-4 text-amber-400" />
            <span>{saving ? 'Saving to Database...' : isEditing ? 'Update Variety' : 'Publish Variety'}</span>
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-700">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span className="leading-relaxed font-semibold">{errorMessage}</span>
        </div>
      )}

      {/* Main Form Form */}
      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Botanical Identity */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
          <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3 flex items-center justify-between">
            <span>Botanical Identity & Publishing</span>
            <label className="flex items-center gap-2 text-xs font-bold cursor-pointer">
              <span className={isPublished ? 'text-emerald-700' : 'text-stone-400'}>
                {isPublished ? 'Published Live' : 'Saved as Draft'}
              </span>
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-5 h-5 accent-emerald-700 rounded-md cursor-pointer"
              />
            </label>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Variety Name *
              </label>
              <input
                type="text"
                required
                value={varietyName}
                onChange={(e) => handleNameChange(e.target.value)}
                placeholder="e.g. Alphonso (Hapus)"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Scientific / Cultivar Name
              </label>
              <input
                type="text"
                value={scientificName}
                onChange={(e) => setScientificName(e.target.value)}
                placeholder="e.g. Mangifera indica cv. Alphonso"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm italic focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Geographic Origin
              </label>
              <input
                type="text"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                placeholder="e.g. Ratnagiri, Maharashtra, India"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Harvest Season Window
              </label>
              <input
                type="text"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
                placeholder="e.g. Mid Season (May to June)"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Sweetness Brix Level (°Brix)
              </label>
              <input
                type="number"
                step="0.5"
                min="10"
                max="30"
                value={brixSweetness || ''}
                onChange={(e) => setBrixSweetness(e.target.value ? parseFloat(e.target.value) : undefined)}
                placeholder="e.g. 21.5"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              URL Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="alphonso-hapus"
              className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Short Description (Card Summary) *
            </label>
            <textarea
              required
              rows={2}
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              placeholder="Brief 1-2 sentence overview shown in search cards..."
              className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
              Full Botanical & Historical Description
            </label>
            <textarea
              rows={6}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              placeholder="Detailed multi-paragraph history, cultivar evolution, tree morphology, and heritage narrative..."
              className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white leading-relaxed"
            />
          </div>
        </div>

        {/* Sensory & Physical Attributes */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
          <h2 className="font-serif text-xl font-bold text-stone-900 border-b border-stone-100 pb-3">
            Sensory, Flesh & Agronomic Characteristics
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Taste & Flavour Notes
              </label>
              <input
                type="text"
                value={taste}
                onChange={(e) => setTaste(e.target.value)}
                placeholder="e.g. Rich saffron honey with sub-acid finish"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Colour & Appearance
              </label>
              <input
                type="text"
                value={colour}
                onChange={(e) => setColour(e.target.value)}
                placeholder="e.g. Bright canary gold skin with deep orange pulp"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Flesh Texture & Fiber
              </label>
              <input
                type="text"
                value={texture}
                onChange={(e) => setTexture(e.target.value)}
                placeholder="e.g. Completely fiberless, velvety and silky"
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Agronomic Tree Characteristics
              </label>
              <textarea
                rows={3}
                value={characteristics}
                onChange={(e) => setCharacteristics(e.target.value)}
                placeholder="Tree vigor, canopy density, leaf shape, average fruit weight (grams), disease tolerance..."
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                Special Features & Distinctions
              </label>
              <textarea
                rows={3}
                value={specialFeatures}
                onChange={(e) => setSpecialFeatures(e.target.value)}
                placeholder="GI status, royal patronage, culinary pairings, seed-to-flesh ratio..."
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        {/* Photographs & Visual Gallery Management */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-stone-900">
                Mango Photographs & Gallery
              </h2>
              <p className="text-xs text-stone-500">
                Upload or select high-resolution photographs. Reorder or change the main featured photograph.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setPhotoTarget('gallery');
                setPhotoModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-50 text-amber-800 hover:bg-amber-100 text-xs font-bold transition-colors"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Add Gallery Image</span>
            </button>
          </div>

          {/* Main Featured Photo */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-2">
              Main Featured Photograph *
            </label>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-4/3 w-full sm:w-60 bg-stone-100 border border-stone-200 shadow-2xs">
                <img
                  src={mainImageUrl}
                  alt="Main photograph"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 px-2 py-1 rounded-md bg-amber-500 text-stone-950 font-bold text-[10px] uppercase">
                  Main Photo
                </div>
              </div>

              <div className="space-y-3 flex-1 w-full">
                <input
                  type="url"
                  value={mainImageUrl}
                  onChange={(e) => setMainImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPhotoTarget('main');
                      setPhotoModalOpen(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold transition-colors"
                  >
                    Change Main Photo
                  </button>
                </div>
                <p className="text-[11px] text-stone-400">
                  This image will be displayed on the public catalog cards and at the top of the variety detail page.
                </p>
              </div>
            </div>
          </div>

          {/* Additional Gallery Photos */}
          <div className="pt-4 border-t border-stone-100 space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
              Additional Gallery Photographs ({galleryImages.length})
            </label>

            {galleryImages.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-stone-200 rounded-2xl text-center space-y-2">
                <Camera className="w-8 h-8 text-stone-300 mx-auto" />
                <div className="text-xs text-stone-500">No additional gallery photographs added.</div>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoTarget('gallery');
                    setPhotoModalOpen(true);
                  }}
                  className="px-3.5 py-1.5 rounded-xl bg-stone-100 text-stone-700 text-xs font-bold hover:bg-stone-200"
                >
                  Upload First Gallery Photo
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {galleryImages.map((img, idx) => (
                  <div
                    key={idx}
                    className="group relative rounded-2xl overflow-hidden aspect-4/3 bg-stone-100 border border-stone-200 shadow-2xs"
                  >
                    <img
                      src={img}
                      alt={`Gallery ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />

                    {/* Action overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                      <div className="flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() => handleSetAsMain(img, idx)}
                          className="px-2 py-1 rounded-md bg-amber-500 text-stone-950 text-[10px] font-bold flex items-center gap-1 shadow-xs"
                          title="Set as Main Photo"
                        >
                          <Star className="w-3 h-3 fill-stone-950" />
                          <span>Make Main</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleRemoveGalleryImage(idx)}
                          className="p-1 rounded-md bg-rose-600 text-white"
                          title="Remove Photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-center gap-2">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => handleMoveGalleryImage(idx, 'left')}
                          className="p-1 rounded-md bg-white/30 hover:bg-white/50 text-white disabled:opacity-30"
                          title="Move Left"
                        >
                          &larr;
                        </button>
                        <button
                          type="button"
                          disabled={idx === galleryImages.length - 1}
                          onClick={() => handleMoveGalleryImage(idx, 'right')}
                          className="p-1 rounded-md bg-white/30 hover:bg-white/50 text-white disabled:opacity-30"
                          title="Move Right"
                        >
                          &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Custom Information Sections (Unlimited & Reorderable) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-6">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <div>
              <h2 className="font-serif text-xl font-bold text-stone-900">
                Custom Information Sub-Sections
              </h2>
              <p className="text-xs text-stone-500">
                Add unlimited custom sections (e.g., &ldquo;Pruning Guidelines&rdquo;, &ldquo;Brix Testing&rdquo;, &ldquo;Culinary Pairings&rdquo;). Reorder or edit at any time.
              </p>
            </div>
            <button
              type="button"
              onClick={handleAddCustomSection}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Sub-Section</span>
            </button>
          </div>

          {customSections.length === 0 ? (
            <div className="p-8 border-2 border-dashed border-stone-200 rounded-2xl text-center space-y-2">
              <Sparkles className="w-8 h-8 text-amber-500/40 mx-auto" />
              <div className="text-xs text-stone-500">
                No custom sub-sections added yet. Click &ldquo;Add Sub-Section&rdquo; to add custom agricultural notes.
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {customSections.map((sec, idx) => (
                <div
                  key={sec.id}
                  className="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-3"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 flex-1">
                      <span className="w-6 h-6 rounded-lg bg-stone-200 text-stone-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <input
                        type="text"
                        value={sec.title}
                        onChange={(e) => handleUpdateSection(sec.id, 'title', e.target.value)}
                        placeholder="Section Title (e.g., Harvesting Protocol)"
                        className="w-full px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-amber-500"
                      />
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => handleMoveSection(idx, 'up')}
                        className="p-1 rounded-lg hover:bg-stone-200 text-stone-500 disabled:opacity-30"
                        title="Move Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === customSections.length - 1}
                        onClick={() => handleMoveSection(idx, 'down')}
                        className="p-1 rounded-lg hover:bg-stone-200 text-stone-500 disabled:opacity-30"
                        title="Move Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSection(sec.id)}
                        className="p-1 rounded-lg hover:bg-rose-100 text-rose-600 transition-colors"
                        title="Delete Section"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <textarea
                    rows={3}
                    value={sec.content}
                    onChange={(e) => handleUpdateSection(sec.id, 'content', e.target.value)}
                    placeholder="Enter detailed content, research citations, or arboricultural guidance for this section..."
                    className="w-full px-3 py-2 rounded-xl bg-white border border-stone-300 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 leading-relaxed"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-stone-200">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-50 transition-colors"
          >
            Cancel & Discard
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setPreviewModalOpen(true)}
              className="px-5 py-2.5 rounded-xl border border-stone-300 text-stone-700 text-xs font-bold hover:bg-stone-50 transition-colors flex items-center gap-1.5"
            >
              <Eye className="w-4 h-4" />
              <span>Preview</span>
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-6 py-2.5 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold shadow-md shadow-emerald-950/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <Check className="w-4 h-4 text-amber-400" />
              <span>{saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Publish to Catalog'}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Photo Selector Modal */}
      <ImageUploadModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onSelectImage={handleAddGalleryImage}
        currentImageUrl={photoTarget === 'main' ? mainImageUrl : ''}
        title={photoTarget === 'main' ? 'Select Main Photograph' : 'Add Gallery Photograph'}
      />

      {/* Live Preview Modal */}
      {previewModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/80 backdrop-blur-xs p-4 sm:p-8 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-6xl mx-auto shadow-2xl border border-stone-200 overflow-hidden relative">
            <div className="sticky top-0 z-20 bg-[#0d281e] text-white px-6 py-4 flex items-center justify-between border-b border-emerald-950">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Eye className="w-4 h-4" />
                <span>Live Public Preview (Unsaved Changes)</span>
              </div>
              <button
                onClick={() => setPreviewModalOpen(false)}
                className="px-3.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors"
              >
                Close Preview
              </button>
            </div>
            <div className="p-4 sm:p-8">
              <VarietyDetailPage
                variety={currentVarietyData}
                allVarieties={allVarieties}
                onBack={() => setPreviewModalOpen(false)}
                onSelectVariety={() => {}}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
