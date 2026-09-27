import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { PRODUCTS, type Product } from '../../data/products';
import { useLanguage } from '../../context/LanguageContext';

interface FeaturedGridProps {
  onSelectProduct: (product: Product) => void;
  onViewCollection: () => void;
}

export const FeaturedGrid: React.FC<FeaturedGridProps> = ({
  onSelectProduct,
  onViewCollection,
}) => {
  const { t } = useLanguage();
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <section className="py-24 sm:py-32 bg-[#FDFBF7] text-[#111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#E8E2D9] pb-8">
          <div>
            <div className="flex items-center space-x-2 text-[11px] uppercase tracking-[0.25em] text-[#B89569] font-medium mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.featured.tag}</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl md:text-6xl font-normal text-[#111] tracking-tight">
              {t.featured.title}
            </h2>
          </div>
          <div className="mt-4 md:mt-0">
            <button
              onClick={onViewCollection}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-medium text-[#111] hover:text-[#B89569] transition-colors group cursor-pointer"
            >
              <span>{t.featured.viewAll} ({PRODUCTS.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {featured.map((product, idx) => (
            <div
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className={`group cursor-pointer flex flex-col justify-between ${
                idx === 1 ? 'lg:translate-y-8' : ''
              } ${idx === 4 ? 'lg:translate-y-8' : ''}`}
            >
              {/* Image Container with editorial zoom */}
              <div className="relative aspect-[3/4] bg-[#F4EFEB] overflow-hidden">
                <img
                  src={product.images.primary}
                  alt={product.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-4 left-4 bg-[#111]/80 text-[#FDFBF7] text-[10px] uppercase tracking-[0.2em] px-2.5 py-1 backdrop-blur-xs font-light">
                  {product.category}
                </div>
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>

              {/* Editorial Caption */}
              <div className="pt-6 pb-2">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif-luxury text-2xl text-[#111] group-hover:text-[#B89569] transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-[#736E67] font-light">
                    {t.featured.inHouseCut}
                  </span>
                </div>
                <p className="text-xs text-[#736E67] font-light mt-1.5 line-clamp-2 leading-relaxed">
                  {product.tagline}
                </p>
                <div className="pt-4 flex items-center justify-between text-xs border-t border-[#E8E2D9]/70 mt-4">
                  <span className="text-[11px] uppercase tracking-wider text-[#736E67]">
                    {t.collection.customFitAvailable}
                  </span>
                  <span className="inline-flex items-center space-x-1 text-xs uppercase tracking-widest text-[#111] group-hover:text-[#B89569] font-medium transition-colors">
                    <span>{t.featured.inspect}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Editorial Callout */}
        <div className="mt-20 sm:mt-28 text-center border-t border-[#E8E2D9] pt-12">
          <p className="font-serif-luxury italic text-xl sm:text-2xl text-[#736E67] max-w-xl mx-auto">
            {t.featured.quote}
          </p>
          <div className="mt-6">
            <button
              onClick={onViewCollection}
              className="inline-flex items-center space-x-3 px-8 py-3.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
            >
              <span>{t.featured.exploreCategories}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
