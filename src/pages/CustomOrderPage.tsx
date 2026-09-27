import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { Scissors, ArrowUpRight, Upload, Calendar, Check } from 'lucide-react';

interface CustomOrderPageProps {
  initialDesign?: string;
  onShowToast: (msg: string, sub?: string) => void;
  onNavigateHome: () => void;
}

export const CustomOrderPage: React.FC<CustomOrderPageProps> = ({
  initialDesign = '',
  onShowToast,
}) => {
  const { t, getLocalizedWhatsAppLink } = useLanguage();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [clothingType, setClothingType] = useState('Evening Gown / Dress');
  const [color, setColor] = useState('');
  const [fabric, setFabric] = useState('');
  const [sizingType, setSizingType] = useState<'standard' | 'measurements'>('standard');
  const [standardSize, setStandardSize] = useState('Size M');
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [height, setHeight] = useState('');
  const [description, setDescription] = useState(
    initialDesign ? `I want to customize ${initialDesign} with...` : ''
  );
  const [deliveryDate, setDeliveryDate] = useState('');
  const [fileName, setFileName] = useState<string | null>(null);

  const clothingTypes = [
    'Evening Gown / Dress',
    'Tailored Two-Piece Set',
    'Sculptural Top / Blouse',
    'Pleated or Column Skirt',
    'Tailored Suit / Blazer',
    'Wedding / Occasion Wear',
    'Completely Original Concept'
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast(
      'Custom Order Request Received',
      `Thank you ${name || ''}. Our lead tailor will review your vision and contact you on WhatsApp (${phone || BRAND_CONFIG.whatsappNumber}) within 24 hours.`
    );

    // Reset form
    setName('');
    setPhone('');
    setColor('');
    setFabric('');
    setDescription('');
    setDeliveryDate('');
    setFileName(null);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#111] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FDFBF7] py-20 sm:py-24 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium mb-3">
            <Scissors className="w-3.5 h-3.5" />
            <span>{t.customOrderPage.tag}</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight">
            {t.customOrderPage.title}
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#D5CEBF] font-light max-w-xl mx-auto leading-relaxed">
            {t.customOrderPage.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16">
        {/* Direct WhatsApp Callout Banner */}
        <div className="bg-[#F4EFEB] border border-[#E8E2D9] p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="text-center md:text-left">
            <span className="text-[10px] uppercase tracking-widest text-[#B89569] font-semibold block mb-1">
              Skip The Form
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#111]">
              {t.customOrderPage.directTitle}
            </h3>
            <p className="text-xs sm:text-sm text-[#736E67] font-light mt-1">
              {t.customOrderPage.directDesc}
            </p>
          </div>

          <a
            href={getLocalizedWhatsAppLink('custom')}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-8 py-4 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center space-x-2 shadow-md"
          >
            <span>{t.customOrderPage.chatBtn}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Order Request Form Column */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-10 border border-[#E8E2D9] shadow-sm">
            <div className="border-b border-[#E8E2D9] pb-4 mb-8">
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-[#111]">
                {t.customOrderPage.formTitle}
              </h2>
              <p className="text-xs text-[#736E67] font-light mt-1">
                {t.customOrderPage.formSubtitle}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.customOrderPage.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.customOrderPage.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Include country code"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>
              </div>

              {/* Garment Type */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                  {t.customOrderPage.clothingTypeLabel}
                </label>
                <select
                  value={clothingType}
                  onChange={(e) => setClothingType(e.target.value)}
                  className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111] cursor-pointer"
                >
                  {clothingTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              {/* Color & Fabric Preferences */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.customOrderPage.colorLabel}
                  </label>
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    placeholder="e.g. Noir, Cream, Terracotta, Olive"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.customOrderPage.fabricLabel}
                  </label>
                  <input
                    type="text"
                    value={fabric}
                    onChange={(e) => setFabric(e.target.value)}
                    placeholder="e.g. Heavy Silk, Linen, Poplin, Wool"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>
              </div>

              {/* Sizing & Measurements Mode */}
              <div className="pt-2">
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-2">
                  {t.customOrderPage.sizingLabel}
                </label>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <button
                    type="button"
                    onClick={() => setSizingType('standard')}
                    className={`py-2.5 px-3 text-xs uppercase tracking-wider font-medium border text-center transition-all cursor-pointer ${
                      sizingType === 'standard'
                        ? 'border-[#111] bg-[#111] text-white'
                        : 'border-[#D5CEBF] bg-[#FDFBF7] text-[#736E67]'
                    }`}
                  >
                    {t.customOrderPage.standardSizing}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSizingType('measurements')}
                    className={`py-2.5 px-3 text-xs uppercase tracking-wider font-medium border text-center transition-all cursor-pointer ${
                      sizingType === 'measurements'
                        ? 'border-[#111] bg-[#111] text-white'
                        : 'border-[#D5CEBF] bg-[#FDFBF7] text-[#736E67]'
                    }`}
                  >
                    {t.customOrderPage.exactMeasurements}
                  </button>
                </div>

                {sizingType === 'standard' ? (
                  <div className="flex flex-wrap gap-2">
                    {['Size XS', 'Size S', 'Size M', 'Size L', 'Size XL'].map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setStandardSize(sz)}
                        className={`px-4 py-2 text-xs uppercase tracking-wider border cursor-pointer ${
                          standardSize === sz
                            ? 'border-[#B89569] bg-[#F4EFEB] font-semibold text-[#111]'
                            : 'border-[#D5CEBF] text-[#736E67]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#F4EFEB] border border-[#E8E2D9]">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#736E67] mb-1">{t.customOrderPage.bust}</span>
                      <input
                        type="text"
                        value={bust}
                        onChange={(e) => setBust(e.target.value)}
                        placeholder="e.g. 88 cm"
                        className="w-full bg-white border border-[#D5CEBF] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#736E67] mb-1">{t.customOrderPage.waist}</span>
                      <input
                        type="text"
                        value={waist}
                        onChange={(e) => setWaist(e.target.value)}
                        placeholder="e.g. 68 cm"
                        className="w-full bg-white border border-[#D5CEBF] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#736E67] mb-1">{t.customOrderPage.hips}</span>
                      <input
                        type="text"
                        value={hips}
                        onChange={(e) => setHips(e.target.value)}
                        placeholder="e.g. 96 cm"
                        className="w-full bg-white border border-[#D5CEBF] p-2 text-xs"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#736E67] mb-1">{t.customOrderPage.height}</span>
                      <input
                        type="text"
                        value={height}
                        onChange={(e) => setHeight(e.target.value)}
                        placeholder="e.g. 172 cm"
                        className="w-full bg-white border border-[#D5CEBF] p-2 text-xs"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Design Description */}
              <div>
                <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                  {t.customOrderPage.descLabel}
                </label>
                <textarea
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the silhouette, neckline, sleeve length, train, slit, or modifications to an existing look..."
                  className="w-full bg-[#FDFBF7] border border-[#D5CEBF] p-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                />
              </div>

              {/* Target Delivery Date & Reference Image */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5 flex items-center space-x-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#B89569]" />
                    <span>{t.customOrderPage.deliveryDateLabel}</span>
                  </label>
                  <input
                    type="date"
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5 flex items-center space-x-1.5">
                    <Upload className="w-3.5 h-3.5 text-[#B89569]" />
                    <span>{t.customOrderPage.inspirationLabel}</span>
                  </label>
                  <label className="w-full flex items-center justify-center border border-dashed border-[#B89569] p-3 bg-[#FDFBF7] hover:bg-[#F4EFEB] transition-colors cursor-pointer text-xs text-[#736E67]">
                    <span className="truncate">{fileName || t.customOrderPage.uploadPlaceholder}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-all text-xs uppercase tracking-[0.2em] font-medium cursor-pointer shadow-lg"
                >
                  {t.customOrderPage.submitBtn}
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar / Atelier Promises Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-[#111] text-[#FDFBF7] p-6 sm:p-8">
              <span className="text-[10px] uppercase tracking-widest text-[#B89569] font-medium block mb-2">
                The Tailor's Guarantee
              </span>
              <h3 className="font-serif-luxury text-2xl font-normal">
                Dedicated In-House Craftsmanship
              </h3>
              <ul className="mt-6 space-y-4 text-xs text-[#D5CEBF] font-light">
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-[#B89569] shrink-0 mt-0.5" />
                  <span>Pattern cut individually for each client, never mass graded.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-[#B89569] shrink-0 mt-0.5" />
                  <span>Personal WhatsApp consultation to confirm design sketches, measurements, and fabric swatches.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-[#B89569] shrink-0 mt-0.5" />
                  <span>Professional internal finishing: french seams, blind hems, and hand pressing.</span>
                </li>
                <li className="flex items-start space-x-3">
                  <Check className="w-4 h-4 text-[#B89569] shrink-0 mt-0.5" />
                  <span>Delivery to your address with secure presentation packaging.</span>
                </li>
              </ul>
            </div>

            {/* Atelier Image */}
            <div className="aspect-[4/5] bg-[#E8E2D9] overflow-hidden shadow-md">
              <img
                src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80"
                alt="Tailor cutting pattern on table"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
