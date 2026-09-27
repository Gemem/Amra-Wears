import React, { useState } from 'react';
import { PRODUCTS, type Product } from '../data/products';
import { BRAND_CONFIG } from '../config/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { ArrowLeft, ArrowUpRight, Scissors, Check, Ruler, ShieldAlert, Heart } from 'lucide-react';
import { Modal } from '../components/common/Modal';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onSelectProduct: (p: Product) => void;
  onNavigateToCustomOrder: (prefillProduct?: string) => void;
  onShowToast: (msg: string, sub?: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onBack,
  onSelectProduct,
  onNavigateToCustomOrder,
  onShowToast,
}) => {
  const { t, getLocalizedWhatsAppLink } = useLanguage();
  const [selectedImage, setSelectedImage] = useState<string>(product.images.primary);
  const [selectedSize, setSelectedSize] = useState<string>(product.availableSizes[0] || 'XS');
  const [selectedColor, setSelectedColor] = useState(product.availableColors[0] || { name: 'Default', hex: '#111' });
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  // Form states for in-modal inquiry
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryPhone, setInquiryPhone] = useState('');
  const [inquiryNotes, setInquiryNotes] = useState('');

  const images = [
    product.images.primary,
    product.images.detail,
    product.images.alternate,
  ];

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquiryModalOpen(false);
    onShowToast(
      'Inquiry Sent to Atelier',
      `We received your request for "${product.name}". Our team will contact you shortly via WhatsApp (${inquiryPhone || BRAND_CONFIG.whatsappNumber}).`
    );
    setInquiryName('');
    setInquiryPhone('');
    setInquiryNotes('');
  };

  const relatedProducts = PRODUCTS
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 3);

  const finalRelated = relatedProducts.length > 0 
    ? relatedProducts 
    : PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-[#FDFBF7] text-[#111] min-h-screen pb-24">
      {/* Top Breadcrumb & Back Action */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={onBack}
          className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#736E67] hover:text-[#111] transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>{t.productDetail.backBtn}</span>
        </button>
      </div>

      {/* Main Product Presentation */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Multi-angle Photography */}
          <div className="lg:col-span-7 space-y-4">
            {/* Primary Main Image */}
            <div className="relative aspect-[3/4] bg-[#F4EFEB] overflow-hidden shadow-xl">
              <img
                src={selectedImage}
                alt={`${product.name} editorial view`}
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#111]/80 text-[#FDFBF7] text-[10px] uppercase tracking-[0.2em] px-3 py-1 backdrop-blur-xs">
                {product.category}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-[3/4] overflow-hidden bg-[#F4EFEB] border-2 transition-all cursor-pointer ${
                    selectedImage === img ? 'border-[#111]' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} view ${idx + 1}`}
                    className="w-full h-full object-cover object-center"
                  />
                </button>
              ))}
            </div>

            <div className="text-[11px] text-[#736E67] text-center pt-2 font-light">
              Multi-angle atelier photography. Click thumbnails to inspect silhouettes and fabric textures.
            </div>
          </div>

          {/* Right Column: Editorial Specifications & Conversion */}
          <div className="lg:col-span-5 space-y-8">
            {/* Title & Category Header */}
            <div className="border-b border-[#E8E2D9] pb-6">
              <div className="flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.25em] text-[#B89569] font-medium">
                  {product.category} • In-House Tailored
                </span>
                <button
                  onClick={() => {
                    setIsSaved(!isSaved);
                    onShowToast(
                      isSaved ? 'Removed from Lookbook Moodboard' : 'Saved to Your Moodboard',
                      product.name
                    );
                  }}
                  className="p-1.5 text-[#736E67] hover:text-[#111] transition-colors cursor-pointer"
                  aria-label="Save to favorites"
                >
                  <Heart className={`w-5 h-5 ${isSaved ? 'fill-[#111] text-[#111]' : ''}`} />
                </button>
              </div>

              <h1 className="font-serif-luxury text-3xl sm:text-4xl md:text-5xl font-normal text-[#111] mt-2 tracking-tight">
                {product.name}
              </h1>

              <p className="mt-3 text-xs sm:text-sm text-[#736E67] font-light leading-relaxed">
                {product.tagline}
              </p>
            </div>

            {/* Description & Fabric Details */}
            <div className="space-y-4">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#111] font-semibold mb-1.5">
                  {t.productDetail.narrativeTitle}
                </h4>
                <p className="text-xs text-[#736E67] font-light leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="pt-2">
                <h4 className="text-xs uppercase tracking-widest text-[#111] font-semibold mb-1.5">
                  {t.productDetail.fabricTitle}
                </h4>
                <p className="text-xs text-[#736E67] font-light leading-relaxed bg-[#F4EFEB] p-3 border border-[#E8E2D9]">
                  {product.fabric}
                </p>
              </div>
            </div>

            {/* Sizing Selector */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs uppercase tracking-widest text-[#111] font-semibold">
                  {t.productDetail.selectSize}
                </h4>
                <span className="text-[11px] text-[#B89569] font-medium uppercase tracking-wider flex items-center space-x-1">
                  <Ruler className="w-3 h-3" />
                  <span>{t.collection.customFitAvailable}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.availableSizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2.5 text-xs font-medium uppercase tracking-wider border transition-all cursor-pointer ${
                      selectedSize === size
                        ? 'border-[#111] bg-[#111] text-[#FDFBF7]'
                        : 'border-[#D5CEBF] bg-[#FFF] text-[#111] hover:border-[#111]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs uppercase tracking-widest text-[#111] font-semibold">
                {t.productDetail.colorway} <span className="font-light text-[#736E67]">{selectedColor.name}</span>
              </h4>
              <div className="flex items-center space-x-3">
                {product.availableColors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`relative w-7 h-7 rounded-full border transition-all cursor-pointer ${
                      selectedColor.name === color.name
                        ? 'ring-2 ring-offset-2 ring-[#111] scale-110'
                        : 'border-[#CCC] hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Customization Details Box */}
            <div className="p-4 bg-[#F4EFEB] border border-[#E8E2D9] space-y-2">
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#B89569] font-semibold">
                <Scissors className="w-3.5 h-3.5" />
                <span>{t.productDetail.customCapabilities}</span>
              </div>
              <ul className="space-y-1.5 text-xs text-[#736E67] font-light">
                {product.customizationOptions.map((opt, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <Check className="w-3.5 h-3.5 text-[#B89569] mt-0.5 shrink-0" />
                    <span>{opt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Primary Order & WhatsApp Actions */}
            <div className="space-y-3 pt-4 border-t border-[#E8E2D9]">
              {/* WhatsApp Conversion CTA */}
              <a
                href={getLocalizedWhatsAppLink('product', product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center space-x-3 py-4 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-all text-xs uppercase tracking-[0.2em] font-medium shadow-xl group"
              >
                <span>{t.productDetail.requestWhatsapp}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>

              {/* Direct In-App Custom Order Request */}
              <button
                onClick={() => onNavigateToCustomOrder(product.name)}
                className="w-full flex items-center justify-center space-x-2 py-3.5 bg-transparent border border-[#111] text-[#111] hover:bg-[#111] hover:text-[#FDFBF7] transition-all text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
              >
                <Scissors className="w-3.5 h-3.5 text-[#B89569]" />
                <span>{t.productDetail.commissionMeasurements}</span>
              </button>

              {/* Direct Quick Inquiry Button */}
              <button
                onClick={() => setInquiryModalOpen(true)}
                className="w-full text-center text-xs text-[#736E67] hover:text-[#111] underline underline-offset-4 py-1 cursor-pointer"
              >
                {t.productDetail.directInquiry}
              </button>
            </div>

            {/* Notice regarding pricing & consultation rule */}
            <div className="p-3 bg-[#FAF7F0] border border-[#E6DEC8] text-[11px] text-[#736E67] font-light flex items-start space-x-2">
              <ShieldAlert className="w-4 h-4 text-[#B89569] shrink-0 mt-0.5" />
              <p>
                {t.productDetail.consultationNote}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Pieces */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-28 border-t border-[#E8E2D9] pt-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-[#B89569] font-medium block mb-1">
              {t.productDetail.completeLook}
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-[#111]">
              {t.productDetail.appreciateTitle}
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {finalRelated.map((rel) => (
            <div
              key={rel.id}
              onClick={() => {
                onSelectProduct(rel);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group cursor-pointer"
            >
              <div className="aspect-[3/4] bg-[#F4EFEB] overflow-hidden">
                <img
                  src={rel.images.primary}
                  alt={rel.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="pt-3">
                <h4 className="font-serif-luxury text-xl text-[#111] group-hover:text-[#B89569] transition-colors">
                  {rel.name}
                </h4>
                <p className="text-xs text-[#736E67] font-light mt-0.5">
                  {rel.category} • {t.collection.customFitAvailable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Inquiry Modal */}
      <Modal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        title={`Inquire: ${product.name}`}
        subtitle="Atelier Consultation Request"
      >
        <form onSubmit={handleInquirySubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1">
              {t.customOrderPage.nameLabel}
            </label>
            <input
              type="text"
              required
              value={inquiryName}
              onChange={(e) => setInquiryName(e.target.value)}
              placeholder="e.g. Elena Vance"
              className="w-full bg-[#FFF] border border-[#D5CEBF] px-3.5 py-2.5 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1">
              {t.customOrderPage.phoneLabel}
            </label>
            <input
              type="tel"
              required
              value={inquiryPhone}
              onChange={(e) => setInquiryPhone(e.target.value)}
              placeholder="e.g. +1 (555) 000-0000"
              className="w-full bg-[#FFF] border border-[#D5CEBF] px-3.5 py-2.5 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#736E67] mb-1">Selected Size</span>
              <div className="p-2 bg-[#F4EFEB] text-xs font-medium text-[#111] border border-[#E8E2D9]">
                {selectedSize}
              </div>
            </div>
            <div>
              <span className="block text-[11px] uppercase tracking-wider text-[#736E67] mb-1">Colorway</span>
              <div className="p-2 bg-[#F4EFEB] text-xs font-medium text-[#111] border border-[#E8E2D9]">
                {selectedColor.name}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1">
              Customization Requests or Questions
            </label>
            <textarea
              rows={3}
              value={inquiryNotes}
              onChange={(e) => setInquiryNotes(e.target.value)}
              placeholder="Tell us about your height, fit preferences, or target event date..."
              className="w-full bg-[#FFF] border border-[#D5CEBF] p-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full py-3.5 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer"
            >
              Submit Design Inquiry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
