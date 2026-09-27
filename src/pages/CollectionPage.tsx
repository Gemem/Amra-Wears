import React, { useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { ArrowRight, Scissors, Sparkles, Filter } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface CollectionPageProps {
  onSelectProduct: (product: Product) => void;
  onRequestCustom: () => void;
}

type CategoryType = 'All' | 'Dresses' | 'Sets' | 'Tops' | 'Skirts' | 'Custom Designs';

export const CollectionPage: React.FC<CollectionPageProps> = ({
  onSelectProduct,
  onRequestCustom,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('All');
  const { t } = useLanguage();

  const categories: { key: CategoryType; label: string }[] = [
    { key: 'All', label: t.collection.all },
    { key: 'Dresses', label: t.collection.dresses },
    { key: 'Sets', label: t.collection.sets },
    { key: 'Tops', label: t.collection.tops },
    { key: 'Skirts', label: t.collection.skirts },
    { key: 'Custom Designs', label: t.collection.customDesigns },
  ];

  const filteredProducts = selectedCategory === 'All'
    ? PRODUCTS
    : PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-[#FDFBF7] min-h-screen text-[#111] pb-24">
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FDFBF7] py-20 sm:py-24 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium block mb-3">
            {t.collection.tag}
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight">
            {t.collection.title}
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#D5CEBF] font-light max-w-xl mx-auto leading-relaxed">
            {t.collection.subtitle}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[73px] z-20 bg-[#FDFBF7]/95 backdrop-blur-md border-b border-[#E8E2D9] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between overflow-x-auto no-scrollbar py-1">
            <div className="flex items-center space-x-2 shrink-0 pr-4">
              <Filter className="w-3.5 h-3.5 text-[#736E67]" />
              <span className="text-[11px] uppercase tracking-widest text-[#736E67] font-medium hidden sm:inline">
                {t.collection.filterLabel}
              </span>
            </div>

            <div className="flex items-center space-x-1 sm:space-x-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.key;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setSelectedCategory(cat.key)}
                    className={`px-3.5 py-1.5 text-xs uppercase tracking-[0.15em] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#111] text-[#FDFBF7]'
                        : 'text-[#736E67] hover:text-[#111] hover:bg-[#F4EFEB]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs text-[#736E67] font-light pl-4 shrink-0 hidden md:block">
              {filteredProducts.length} pieces
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-serif-luxury text-2xl text-[#736E67]">
              No designs found in this category.
            </p>
            <button
              onClick={() => setSelectedCategory('All')}
              className="mt-4 text-xs uppercase tracking-widest text-[#111] underline underline-offset-4 cursor-pointer"
            >
              Reset to all categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer flex flex-col justify-between"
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
                  <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="w-full text-center py-3 bg-[#FDFBF7] text-[#111] text-xs uppercase tracking-[0.2em] font-medium shadow-md">
                      {t.collection.viewDetails}
                    </span>
                  </div>
                </div>

                {/* Information */}
                <div className="pt-5 pb-2">
                  <div className="flex items-baseline justify-between">
                    <h3 className="font-serif-luxury text-2xl text-[#111] group-hover:text-[#B89569] transition-colors">
                      {product.name}
                    </h3>
                  </div>
                  <p className="text-xs text-[#736E67] font-light mt-1.5 line-clamp-2 leading-relaxed">
                    {product.tagline}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#E8E2D9] flex items-center justify-between text-xs">
                    <span className="text-[11px] uppercase tracking-wider text-[#B89569]">
                      {t.collection.customFitAvailable}
                    </span>
                    <span className="inline-flex items-center space-x-1 uppercase tracking-widest text-[#111] group-hover:text-[#B89569] transition-colors font-medium">
                      <span>{t.featured.inspect}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Tailoring Callout Card */}
        <div className="mt-20 p-8 sm:p-12 bg-[#F4EFEB] border border-[#E8E2D9] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#B89569] font-medium mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.bespoke.tag}</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#111]">
              {t.collection.customCalloutTitle}
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#736E67] font-light leading-relaxed">
              {t.collection.customCalloutDesc}
            </p>
          </div>

          <button
            onClick={onRequestCustom}
            className="shrink-0 px-6 py-3.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2 cursor-pointer"
          >
            <Scissors className="w-3.5 h-3.5 text-[#B89569]" />
            <span>{t.collection.customCalloutBtn}</span>
          </button>
        </div>
      </section>
    </div>
  );
};
