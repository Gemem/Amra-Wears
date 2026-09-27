import React, { useState } from 'react';
import { LOOKBOOK_ENTRIES } from '../data/lookbook';
import { Lightbox } from '../components/common/Lightbox';
import { Maximize2, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface LookbookPageProps {
  onNavigateToCollection: () => void;
  onNavigateToCustom: () => void;
}

export const LookbookPage: React.FC<LookbookPageProps> = ({
  onNavigateToCollection,
  onNavigateToCustom,
}) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const { t } = useLanguage();

  const openLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#111] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FDFBF7] py-20 sm:py-28 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.lookbook.tag}</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight">
            {t.lookbook.title}
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#D5CEBF] font-light max-w-xl mx-auto leading-relaxed">
            {t.lookbook.subtitle}
          </p>
        </div>
      </section>

      {/* Editorial Magazine Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
        {/* Editorial Intro Pullout */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#736E67] block mb-2">
            Editorial Philosophy
          </span>
          <p className="font-serif-luxury text-2xl sm:text-3xl md:text-4xl text-[#111] leading-relaxed font-light italic">
            {t.lookbook.editorialQuote}
          </p>
          <div className="w-12 h-px bg-[#B89569] mx-auto mt-6" />
        </div>

        {/* Asymmetrical Magazine Spread */}
        <div className="space-y-24 sm:space-y-32">
          {/* Spread 1: Big Tall + Quote + Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div 
              className="lg:col-span-7 group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-2xl"
              onClick={() => openLightbox(0)}
            >
              <img
                src={LOOKBOOK_ENTRIES[0].image}
                alt={LOOKBOOK_ENTRIES[0].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 right-4 p-2.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
                Plate 01 — {LOOKBOOK_ENTRIES[0].season}
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#111] leading-tight">
                {LOOKBOOK_ENTRIES[0].title}
              </h2>
              <blockquote className="font-serif-luxury italic text-lg sm:text-xl text-[#736E67] border-l border-[#B89569] pl-4">
                {LOOKBOOK_ENTRIES[0].quote}
              </blockquote>
              <p className="text-xs sm:text-sm text-[#736E67] font-light leading-relaxed">
                {LOOKBOOK_ENTRIES[0].caption}
              </p>
              <div className="pt-2 text-[11px] uppercase tracking-wider text-[#111] font-medium">
                Fabric & Cut: {LOOKBOOK_ENTRIES[0].details}
              </div>
            </div>
          </div>

          {/* Spread 2: Two Portraits side-by-side with asymmetric offset */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16 items-start">
            {/* Left Image */}
            <div 
              className="group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-xl"
              onClick={() => openLightbox(1)}
            >
              <img
                src={LOOKBOOK_ENTRIES[1].image}
                alt={LOOKBOOK_ENTRIES[1].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="p-6 bg-[#FDFBF7]">
                <span className="text-[10px] uppercase tracking-widest text-[#B89569] block mb-1">
                  Plate 02
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#111]">
                  {LOOKBOOK_ENTRIES[1].title}
                </h3>
                <p className="text-xs text-[#736E67] font-light mt-1">
                  {LOOKBOOK_ENTRIES[1].caption}
                </p>
              </div>
            </div>

            {/* Right Image (Offset) */}
            <div 
              className="group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-xl md:translate-y-16"
              onClick={() => openLightbox(2)}
            >
              <img
                src={LOOKBOOK_ENTRIES[2].image}
                alt={LOOKBOOK_ENTRIES[2].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="p-6 bg-[#FDFBF7]">
                <span className="text-[10px] uppercase tracking-widest text-[#B89569] block mb-1">
                  Plate 03
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#111]">
                  {LOOKBOOK_ENTRIES[2].title}
                </h3>
                <p className="text-xs text-[#736E67] font-light mt-1">
                  {LOOKBOOK_ENTRIES[2].caption}
                </p>
              </div>
            </div>
          </div>

          {/* Spread 3: Atelier Studies & Night Silhouette */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center pt-8">
            <div className="lg:col-span-5 order-2 lg:order-1 space-y-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
                Plate 04 & 05
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal text-[#111] leading-tight">
                {LOOKBOOK_ENTRIES[3].title}
              </h2>
              <blockquote className="font-serif-luxury italic text-lg sm:text-xl text-[#736E67] border-l border-[#B89569] pl-4">
                {LOOKBOOK_ENTRIES[3].quote}
              </blockquote>
              <p className="text-xs sm:text-sm text-[#736E67] font-light leading-relaxed">
                {LOOKBOOK_ENTRIES[3].caption}
              </p>
              <div className="pt-4 flex items-center space-x-4">
                <button
                  onClick={() => openLightbox(3)}
                  className="text-xs uppercase tracking-widest text-[#111] font-semibold underline underline-offset-4 cursor-pointer"
                >
                  View Full Plate
                </button>
              </div>
            </div>

            <div 
              className="lg:col-span-7 order-1 lg:order-2 group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-2xl"
              onClick={() => openLightbox(3)}
            >
              <img
                src={LOOKBOOK_ENTRIES[3].image}
                alt={LOOKBOOK_ENTRIES[3].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              <div className="absolute top-4 right-4 p-2.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Spread 4: Full-width Editorial Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div 
              className="group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-xl"
              onClick={() => openLightbox(4)}
            >
              <img
                src={LOOKBOOK_ENTRIES[4].image}
                alt={LOOKBOOK_ENTRIES[4].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700"
              />
              <div className="p-6 bg-[#FDFBF7]">
                <span className="text-[10px] uppercase tracking-widest text-[#B89569] block mb-1">
                  Atelier Documentation
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#111]">
                  {LOOKBOOK_ENTRIES[4].title}
                </h3>
                <p className="text-xs text-[#736E67] font-light mt-1">
                  {LOOKBOOK_ENTRIES[4].caption}
                </p>
              </div>
            </div>

            <div 
              className="group cursor-pointer relative overflow-hidden bg-[#F4EFEB] shadow-xl"
              onClick={() => openLightbox(5)}
            >
              <img
                src={LOOKBOOK_ENTRIES[5].image}
                alt={LOOKBOOK_ENTRIES[5].title}
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-103 transition-transform duration-700"
              />
              <div className="p-6 bg-[#FDFBF7]">
                <span className="text-[10px] uppercase tracking-widest text-[#B89569] block mb-1">
                  Plate 06
                </span>
                <h3 className="font-serif-luxury text-2xl text-[#111]">
                  {LOOKBOOK_ENTRIES[5].title}
                </h3>
                <p className="text-xs text-[#736E67] font-light mt-1">
                  {LOOKBOOK_ENTRIES[5].caption}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA to Collection / Custom */}
        <div className="mt-28 border-t border-[#E8E2D9] pt-16 text-center">
          <p className="text-xs uppercase tracking-[0.25em] text-[#B89569] font-medium mb-3">
            From Editorial to Wardrobe
          </p>
          <h3 className="font-serif-luxury text-3xl sm:text-4xl text-[#111]">
            Experience These Silhouettes
          </h3>
          <p className="mt-3 text-xs sm:text-sm text-[#736E67] font-light max-w-md mx-auto">
            All designs can be ordered from our catalog or commissioned with custom adjustments.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
            <button
              onClick={onNavigateToCollection}
              className="px-8 py-3.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2 cursor-pointer"
            >
              <span>{t.lookbook.exploreCollection}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onNavigateToCustom}
              className="px-8 py-3.5 border border-[#111] text-[#111] hover:bg-[#111] hover:text-[#FDFBF7] transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
            >
              <span>{t.lookbook.commissionPiece}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Fullscreen Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        entries={LOOKBOOK_ENTRIES}
        currentIndex={currentIndex}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(newIdx) => setCurrentIndex(newIdx)}
      />
    </div>
  );
};
