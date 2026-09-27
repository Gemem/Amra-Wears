import React from 'react';
import { Scissors, Ruler, Palette, Sparkles, Check, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';

interface BespokeCraftProps {
  onRequestCustomOrder: () => void;
}

export const BespokeCraft: React.FC<BespokeCraftProps> = ({ onRequestCustomOrder }) => {
  const { t } = useLanguage();

  const customizationPoints = [
    {
      icon: Ruler,
      title: t.bespoke.pillars.measurementsTitle,
      desc: t.bespoke.pillars.measurementsDesc,
    },
    {
      icon: Palette,
      title: t.bespoke.pillars.fabricsTitle,
      desc: t.bespoke.pillars.fabricsDesc,
    },
    {
      icon: Sparkles,
      title: t.bespoke.pillars.silhouetteTitle,
      desc: t.bespoke.pillars.silhouetteDesc,
    },
    {
      icon: Scissors,
      title: t.bespoke.pillars.draftingTitle,
      desc: t.bespoke.pillars.draftingDesc,
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F4EFEB] text-[#111] border-y border-[#E8E2D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Visual Column */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/5] bg-[#E8E2D9] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
                alt="In-house fashion design atelier and tailor craftsmanship"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>

            {/* Overlapping Detail Card */}
            <div className="absolute -bottom-8 -right-4 sm:-right-8 bg-[#FDFBF7] p-6 sm:p-8 max-w-xs shadow-xl border border-[#E8E2D9] hidden sm:block">
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#B89569] font-medium mb-1">
                <Scissors className="w-3.5 h-3.5" />
                <span>Atelier Standard</span>
              </div>
              <p className="font-serif-luxury text-lg text-[#111] leading-snug">
                Every stitch inspected before delivery.
              </p>
              <div className="mt-3 flex items-center space-x-2 text-[11px] text-[#736E67]">
                <Check className="w-3.5 h-3.5 text-[#B89569]" />
                <span>Bespoke consultations via WhatsApp</span>
              </div>
            </div>
          </div>

          {/* Text & Content Column */}
          <div className="lg:col-span-6 lg:pl-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-[#E8E2D9] text-[11px] uppercase tracking-[0.25em] text-[#736E67] font-medium mb-4">
              <Scissors className="w-3 h-3 text-[#B89569]" />
              <span>{t.bespoke.tag}</span>
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-normal text-[#111] tracking-tight leading-[1.1]">
              {t.bespoke.titlePart1} <br />
              <span className="italic text-[#736E67]">{t.bespoke.titlePart2}</span>
            </h2>

            <p className="mt-6 text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              {t.bespoke.description}
            </p>

            {/* Customization Pillars */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#E8E2D9]">
              {customizationPoints.map((point, index) => {
                const Icon = point.icon;
                return (
                  <div key={index} className="space-y-1.5">
                    <div className="flex items-center space-x-2">
                      <Icon className="w-4 h-4 text-[#B89569]" />
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                        {point.title}
                      </h4>
                    </div>
                    <p className="text-xs text-[#736E67] font-light leading-relaxed">
                      {point.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Call to Action */}
            <div className="mt-10 pt-6 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
              <button
                onClick={onRequestCustomOrder}
                className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-medium cursor-pointer shadow-lg group"
              >
                <span>{t.bespoke.requestBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-xs text-[#736E67] text-center sm:text-left font-light">
                Tailored in {BRAND_CONFIG.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
