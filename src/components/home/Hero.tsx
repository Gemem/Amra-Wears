import React from 'react';
import { ArrowDown, Scissors, ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../../config/brandConfig';
import { useLanguage } from '../../context/LanguageContext';

interface HeroProps {
  onExplore: () => void;
  onCustomOrder: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExplore, onCustomOrder }) => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[90vh] lg:min-h-[92vh] flex items-center bg-[#111111] text-[#FDFBF7] overflow-hidden">
      {/* Background Hero Image with LCP Optimization */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=2000&q=85"
          alt="Modern fashion collection editorial presentation"
          fetchPriority="high"
          className="w-full h-full object-cover object-center opacity-45 sm:opacity-50 scale-105 transition-transform duration-1000 ease-out"
        />
        {/* Editorial Vignette & Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/40 to-[#111111]/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 flex flex-col justify-between min-h-[85vh]">
        {/* Top Tagline Badge */}
        <div className="pt-4">
          <div className="inline-flex items-center space-x-2.5 px-3.5 py-1.5 border border-[#FDFBF7]/30 bg-[#111]/40 backdrop-blur-xs text-[11px] uppercase tracking-[0.25em] text-[#D5CEBF]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#B89569]" />
            <span>{t.hero.badge}</span>
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div className="max-w-3xl my-auto py-12">
          <p className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#B89569] font-light mb-4">
            {BRAND_CONFIG.brandName} Atelier
          </p>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal tracking-tight text-[#FDFBF7] leading-[1.05] uppercase">
            {t.hero.headlinePart1} <br />
            {t.hero.headlinePart2} <br />
            <span className="italic font-light text-[#E8E2D9]">{t.hero.headlinePart3}</span>
          </h1>
          <p className="mt-6 text-sm sm:text-base md:text-lg text-[#D5CEBF] font-light max-w-xl leading-relaxed">
            {BRAND_CONFIG.subHeadline}
          </p>

          {/* Action Buttons */}
          <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onExplore}
              className="inline-flex items-center justify-center space-x-3 px-8 py-4 bg-[#FDFBF7] text-[#111] hover:bg-[#B89569] hover:text-[#FDFBF7] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-medium shadow-xl cursor-pointer group"
            >
              <span>{t.hero.explore}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onCustomOrder}
              className="inline-flex items-center justify-center space-x-2.5 px-8 py-4 bg-transparent border border-[#FDFBF7]/40 text-[#FDFBF7] hover:bg-[#FDFBF7]/10 hover:border-[#FDFBF7] transition-all duration-300 text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
            >
              <Scissors className="w-3.5 h-3.5 text-[#B89569]" />
              <span>{t.hero.customOrder}</span>
            </button>
          </div>
        </div>

        {/* Bottom Bar Info */}
        <div className="border-t border-[#FDFBF7]/20 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs text-[#9E9A93] font-light space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-6 uppercase tracking-widest text-[10px]">
            <span>01 / Tailored In-House</span>
            <span>02 / Custom Sizing</span>
            <span>03 / Global Delivery</span>
          </div>

          <button
            onClick={onExplore}
            className="hidden sm:inline-flex items-center space-x-2 text-[11px] uppercase tracking-widest text-[#D5CEBF] hover:text-[#FFF] transition-colors cursor-pointer"
          >
            <span>{t.hero.scrollDiscover}</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};
