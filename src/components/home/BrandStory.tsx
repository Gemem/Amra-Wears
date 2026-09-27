import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';

interface BrandStoryProps {
  onReadMore: () => void;
}

export const BrandStory: React.FC<BrandStoryProps> = ({ onReadMore }) => {
  const { t } = useLanguage();

  return (
    <section className="py-24 sm:py-32 bg-[#FDFBF7] text-[#111] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Story Narrative Column */}
          <div className="lg:col-span-6 order-2 lg:order-1 space-y-6">
            <div className="text-[11px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
              {t.story.tag}
            </div>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-normal text-[#111] tracking-tight leading-[1.1]">
              {t.story.titlePart1} <br />
              <span className="italic text-[#736E67]">{t.story.titlePart2}</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-[#736E67] font-light leading-relaxed">
              <p>
                <strong className="font-medium text-[#111]">{BRAND_CONFIG.brandName}</strong> was founded on a simple conviction: clothing should possess soul, character, and an uncompromising standard of fit. 
              </p>
              <p>
                Operating as an independent designer-tailor atelier in {BRAND_CONFIG.location}, we reject the hurried shortcuts of mass production. Each garment begins as raw yardage on our cutting table and takes shape through patient pattern drafting, careful pressing, and meticulous hand-finishing.
              </p>
              <p>
                Whether you select a silhouette from our seasonal collection or commission a bespoke piece tailored to your personal measurements, our goal is the same: to create garments that make you feel confident, composed, and effortlessly yourself.
              </p>
            </div>

            {/* Editorial Quote Pullout */}
            <blockquote className="border-l-2 border-[#B89569] pl-6 py-2 my-6">
              <p className="font-serif-luxury italic text-lg sm:text-xl text-[#111]">
                {t.story.quote}
              </p>
              <footer className="text-xs uppercase tracking-widest text-[#736E67] mt-2">
                {t.story.author}
              </footer>
            </blockquote>

            <div className="pt-2">
              <button
                onClick={onReadMore}
                className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-medium text-[#111] hover:text-[#B89569] transition-colors group cursor-pointer"
              >
                <span>{t.story.readMore}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Visual Column */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative aspect-[3/4] bg-[#F4EFEB] overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80"
                alt="Modern fashion designer craftsmanship and design aesthetic"
                loading="lazy"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-[#111]/80 backdrop-blur-xs text-[#FDFBF7] text-xs font-light tracking-wide border border-white/10">
                <span className="text-[#B89569] font-medium uppercase text-[10px] tracking-widest block mb-0.5">
                  Designer Dialogue
                </span>
                Every pattern crafted in-house to honor individual contours and movement.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
