import React from 'react';
import {
  Leaf,
  Sun,
  Droplet,
  Compass,
  CheckCircle2,
  TreePine,
  ShieldCheck,
  Award,
  Globe2
} from 'lucide-react';
import { WebsiteContent } from '../../types/mango';

interface AboutPageProps {
  contentMap: Record<string, WebsiteContent>;
  onNavigate: (view: string, param?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ contentMap, onNavigate }) => {
  const storyContent = contentMap['orchard_story'];
  const missionContent = contentMap['cultivation_mission'];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Banner */}
      <section className="relative bg-[#0d281e] text-white py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=1600&auto=format&fit=crop"
            alt="Park Mango Orchard Canopy"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d281e] via-[#0d281e]/80 to-[#0d281e]/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <TreePine className="w-3.5 h-3.5" />
            <span>Living Subtropical Botanical Arboretum</span>
          </div>
          <h1 className="font-serif text-4xl sm:text-6xl font-bold tracking-tight">
            The Living Heritage of Park Mango
          </h1>
          <p className="text-stone-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Preserving centuries of mango biodiversity, artisanal grafting traditions, and open horticultural knowledge across 120 acres of organic grove.
          </p>
        </div>
      </section>

      {/* Orchard Introduction */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
              <Compass className="w-3.5 h-3.5" />
              <span>Sanctuary History</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              {storyContent?.heading || 'Generations of Arboriculture & Pure Soil Wisdom'}
            </h2>
            <p className="text-stone-700 leading-relaxed text-base">
              {storyContent?.description ||
                'Founded as a botanical sanctuary dedicated to Mangifera indica, Park Mango unites rare landraces, ancient palace cultivars, and prized international selections under sustainable biological stewardship.'}
            </p>
            <p className="text-stone-600 text-sm leading-relaxed">
              Our 120-acre estate acts as a genetic repository. While modern commercial monoculture focuses on only two or three shipping-tolerant varieties, Park Mango champions over 40 distinct varieties—preserving the astonishing diversity of flavors, aromas, and botanical traits for future generations.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/60">
                <div className="font-serif text-2xl font-bold text-amber-900">40+</div>
                <div className="text-xs text-amber-800 font-semibold mt-0.5">Living Cultivars</div>
              </div>
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/60">
                <div className="font-serif text-2xl font-bold text-emerald-900">100%</div>
                <div className="text-xs text-emerald-800 font-semibold mt-0.5">Natural Sun Cured</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3">
              <img
                src={
                  storyContent?.imageUrl ||
                  'https://images.unsplash.com/photo-1546548970-71785318a17b?q=80&w=1200'
                }
                alt="Park Mango Orchard Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sustainable Cultivation Science */}
      <section id="cultivation" className="bg-[#f5efe4] py-20 border-y border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800 bg-amber-100 px-3 py-1 rounded-full">
              Horticultural Rigor
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900">
              Mango Cultivation at Park Mango
            </h2>
            <p className="text-stone-600 text-sm">
              We employ regenerative agro-forestry principles designed to maximize tree health, fruit sweetness, and soil longevity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Precision Sub-Canopy Irrigation
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Automated pulse micro-drip emitters deliver filtered rainwater directly to active feeder root zones. During fruit maturation, regulated deficit irrigation is strictly enforced to concentrate natural sugars and anthocyanins.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
                <Sun className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Center-Open Canopy Architecture
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Every mango tree is pruned utilizing our center-open dome technique. This permits optimal air circulation to deter fungal anthracnose naturally without chemical fungicides, while maximizing sun exposure.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-xs space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-800 flex items-center justify-center">
                <Leaf className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-xl font-bold text-stone-900">
                Bee Sanctuary & Pollination
              </h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                Over 60 native Apis cerana beehives thrive within the orchard boundaries. Natural cross-pollination during spring flowering yields robust fruit set and genetic vitality across all botanical blocks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3">
              <img
                src={
                  missionContent?.imageUrl ||
                  'https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?q=80&w=1200'
                }
                alt="Park Mango Mission"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full">
              <Globe2 className="w-3.5 h-3.5" />
              <span>Our Horticultural Mandate</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              {missionContent?.heading || 'Preserving Rare Subtropical Cultivars for Tomorrow'}
            </h2>
            <p className="text-stone-700 leading-relaxed text-base">
              {missionContent?.description ||
                'Our core objective is to serve as an open botanical repository. By accurately recording morphological metrics, brix sweetness, and historical narratives, we ensure that the extraordinary legacy of the tropical mango is accessible to growers, researchers, and culinary historians.'}
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-stone-700 font-medium">
                  <strong>Genetic Conservation:</strong> Shielding endangered cultivars against extinction caused by commercial hybridization.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-stone-700 font-medium">
                  <strong>Zero-Chemical Ethics:</strong> Absolutely no calcium carbide or artificial accelerator agents ever enter the orchard.
                </span>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-stone-700 font-medium">
                  <strong>Open Agricultural Scholarship:</strong> Providing researchers, students, and arborists with real botanical documentation.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Park Mango */}
      <section className="bg-[#0f2e22] text-white py-20 rounded-3xl mx-4 sm:mx-6 lg:px-8">
        <div className="max-w-5xl mx-auto px-4 text-center space-y-12">
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">
              The Park Mango Distinction
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
              Why Park Mango Matters
            </h2>
            <p className="text-stone-300 text-sm max-w-2xl mx-auto">
              In an age of industrial uniformity, we stand as a sanctuary of authentic taste, botanical heritage, and uncompromised agricultural honesty.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-left">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#0f2e22] flex items-center justify-center font-bold">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white">True To Type Purity</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                All cultivars are grafted from certified scion-wood with traced parentage back to geographical indication heritage centers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#0f2e22] flex items-center justify-center font-bold">
                <Award className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white">Non-Commercial Integrity</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                We are not a supermarket or high-volume wholesale distributor. Our sole focus is varietal conservation and open education.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400 text-[#0f2e22] flex items-center justify-center font-bold">
                <TreePine className="w-5 h-5" />
              </div>
              <h4 className="font-serif text-lg font-bold text-white">Living Ecosystem</h4>
              <p className="text-xs text-stone-300 leading-relaxed">
                Biodiversity encompasses companion fruit trees, neem pest barriers, wild grass cover, and bird perches throughout the groves.
              </p>
            </div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('varieties')}
              className="px-8 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs shadow-lg shadow-amber-500/30 transition-all"
            >
              Explore the Varieties Catalog
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
