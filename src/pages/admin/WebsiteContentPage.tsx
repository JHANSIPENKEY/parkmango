import React, { useState } from 'react';
import { Save, Check, Camera, Sparkles, AlertCircle } from 'lucide-react';
import { WebsiteContent } from '../../types/mango';
import { ImageUploadModal } from '../../components/common/ImageUploadModal';

interface WebsiteContentPageProps {
  contentMap: Record<string, WebsiteContent>;
  onSaveContent: (
    sectionName: string,
    content: { heading: string; description: string; imageUrl?: string }
  ) => Promise<void>;
}

export const WebsiteContentPage: React.FC<WebsiteContentPageProps> = ({
  contentMap,
  onSaveContent,
}) => {
  // Hero section state
  const heroInitial = contentMap['home_hero'];
  const [heroHeading, setHeroHeading] = useState(
    heroInitial?.heading || 'The Living Sanctuary of Heritage Mangoes'
  );
  const [heroDesc, setHeroDesc] = useState(
    heroInitial?.description ||
      'Explore the botanical richness, exquisite flavors, and centuries of horticultural craftsmanship at Park Mango. Home to over 40 distinct cultivars across 120 acres of organic grove.'
  );
  const [heroImage, setHeroImage] = useState(
    heroInitial?.imageUrl ||
      'https://images.unsplash.com/photo-1591073113125-e46713c829ed?q=80&w=1600'
  );

  // Orchard Story state
  const storyInitial = contentMap['orchard_story'];
  const [storyHeading, setStoryHeading] = useState(
    storyInitial?.heading || 'Generations of Arboriculture & Pure Soil Wisdom'
  );
  const [storyDesc, setStoryDesc] = useState(
    storyInitial?.description ||
      'At Park Mango, every tree is nurtured with living organic compost, micro-drip rainwater harvesting, and artisanal canopy pruning. We strictly reject artificial chemical ripening, allowing every mango to ripen naturally under the golden sun.'
  );
  const [storyImage, setStoryImage] = useState(
    storyInitial?.imageUrl ||
      'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200'
  );

  // Mission state
  const missionInitial = contentMap['cultivation_mission'];
  const [missionHeading, setMissionHeading] = useState(
    missionInitial?.heading || 'Preserving Rare Subtropical Cultivars for Tomorrow'
  );
  const [missionDesc, setMissionDesc] = useState(
    missionInitial?.description ||
      'Our core botanical objective is to serve as an open educational repository. By accurately recording morphological metrics, brix sweetness, and historical narratives, we ensure that the extraordinary legacy of the tropical mango is accessible to growers, researchers, and culinary historians.'
  );
  const [missionImage, setMissionImage] = useState(
    missionInitial?.imageUrl ||
      'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200'
  );

  // Saving states
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [successSection, setSuccessSection] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Image modal state
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [photoTarget, setPhotoTarget] = useState<'hero' | 'story' | 'mission'>('hero');

  const handleSave = async (section: 'hero' | 'story' | 'mission') => {
    setSavingSection(section);
    setErrorMsg(null);
    try {
      if (section === 'hero') {
        await onSaveContent('home_hero', {
          heading: heroHeading,
          description: heroDesc,
          imageUrl: heroImage,
        });
      } else if (section === 'story') {
        await onSaveContent('orchard_story', {
          heading: storyHeading,
          description: storyDesc,
          imageUrl: storyImage,
        });
      } else if (section === 'mission') {
        await onSaveContent('cultivation_mission', {
          heading: missionHeading,
          description: missionDesc,
          imageUrl: missionImage,
        });
      }
      setSuccessSection(section);
      setTimeout(() => setSuccessSection(null), 3000);
    } catch (err: any) {
      console.error('Failed to save website content:', err);
      setErrorMsg(err.message || 'Error occurred while saving content to Firestore.');
    } finally {
      setSavingSection(null);
    }
  };

  const handleApplyImage = (url: string) => {
    if (photoTarget === 'hero') setHeroImage(url);
    if (photoTarget === 'story') setStoryImage(url);
    if (photoTarget === 'mission') setMissionImage(url);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-20">
      {/* Top Header */}
      <div>
        <h1 className="font-serif text-3xl font-extrabold text-[#0f2e22]">
          Website Editorial Content
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 mt-1">
          Customize website copy, banner images, and orchard narratives dynamically without editing code.
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-700">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
          <span className="leading-relaxed font-semibold">{errorMsg}</span>
        </div>
      )}

      {/* Hero Section Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <h2 className="font-serif text-lg font-bold text-stone-900">
              Homepage Hero Banner Section
            </h2>
          </div>
          <button
            type="button"
            disabled={savingSection === 'hero'}
            onClick={() => handleSave('hero')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold transition-all disabled:opacity-50"
          >
            {successSection === 'hero' ? (
              <>
                <Check className="w-4 h-4 text-amber-400" />
                <span>Saved Live!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-amber-400" />
                <span>{savingSection === 'hero' ? 'Saving...' : 'Save Hero Copy'}</span>
              </>
            )}
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Main Headline
          </label>
          <input
            type="text"
            value={heroHeading}
            onChange={(e) => setHeroHeading(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Introductory Narrative
          </label>
          <textarea
            rows={3}
            value={heroDesc}
            onChange={(e) => setHeroDesc(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Background Photograph
          </label>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="relative rounded-2xl overflow-hidden aspect-16/9 w-full sm:w-56 bg-stone-100 border border-stone-200">
              <img src={heroImage} alt="Hero preview" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2 flex-1 w-full">
              <input
                type="url"
                value={heroImage}
                onChange={(e) => setHeroImage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  setPhotoTarget('hero');
                  setPhotoModalOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Select New Photo</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Orchard Story Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-600"></span>
            <h2 className="font-serif text-lg font-bold text-stone-900">
              The Orchard Heritage & Soil Story
            </h2>
          </div>
          <button
            type="button"
            disabled={savingSection === 'story'}
            onClick={() => handleSave('story')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold transition-all disabled:opacity-50"
          >
            {successSection === 'story' ? (
              <>
                <Check className="w-4 h-4 text-amber-400" />
                <span>Saved Live!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-amber-400" />
                <span>{savingSection === 'story' ? 'Saving...' : 'Save Story Copy'}</span>
              </>
            )}
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Section Title
          </label>
          <input
            type="text"
            value={storyHeading}
            onChange={(e) => setStoryHeading(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Orchard Narrative
          </label>
          <textarea
            rows={3}
            value={storyDesc}
            onChange={(e) => setStoryDesc(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Feature Photograph
          </label>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="relative rounded-2xl overflow-hidden aspect-16/9 w-full sm:w-56 bg-stone-100 border border-stone-200">
              <img src={storyImage} alt="Story preview" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2 flex-1 w-full">
              <input
                type="url"
                value={storyImage}
                onChange={(e) => setStoryImage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  setPhotoTarget('story');
                  setPhotoModalOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Select New Photo</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cultivation Mission Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-teal-600"></span>
            <h2 className="font-serif text-lg font-bold text-stone-900">
              Botanical Mission Statement
            </h2>
          </div>
          <button
            type="button"
            disabled={savingSection === 'mission'}
            onClick={() => handleSave('mission')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0f2e22] hover:bg-[#164433] text-white text-xs font-bold transition-all disabled:opacity-50"
          >
            {successSection === 'mission' ? (
              <>
                <Check className="w-4 h-4 text-amber-400" />
                <span>Saved Live!</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4 text-amber-400" />
                <span>{savingSection === 'mission' ? 'Saving...' : 'Save Mission Copy'}</span>
              </>
            )}
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Mission Headline
          </label>
          <input
            type="text"
            value={missionHeading}
            onChange={(e) => setMissionHeading(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Mission Declaration
          </label>
          <textarea
            rows={3}
            value={missionDesc}
            onChange={(e) => setMissionDesc(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white leading-relaxed"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
            Mission Photograph
          </label>
          <div className="flex flex-col sm:flex-row items-start gap-4">
            <div className="relative rounded-2xl overflow-hidden aspect-16/9 w-full sm:w-56 bg-stone-100 border border-stone-200">
              <img src={missionImage} alt="Mission preview" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-2 flex-1 w-full">
              <input
                type="url"
                value={missionImage}
                onChange={(e) => setMissionImage(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  setPhotoTarget('mission');
                  setPhotoModalOpen(true);
                }}
                className="px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1.5"
              >
                <Camera className="w-3.5 h-3.5" />
                <span>Select New Photo</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Photo Selector Modal */}
      <ImageUploadModal
        isOpen={photoModalOpen}
        onClose={() => setPhotoModalOpen(false)}
        onSelectImage={handleApplyImage}
        title="Select Section Photograph"
      />
    </div>
  );
};
