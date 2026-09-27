import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brandConfig';
import { useLanguage } from '../context/LanguageContext';
import { MessageSquare, ArrowUpRight, MapPin, Mail, ChevronDown, Send } from 'lucide-react';
import { InstagramIcon, TikTokIcon } from '../components/common/SocialIcons';

interface ContactPageProps {
  onShowToast: (msg: string, sub?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onShowToast }) => {
  const { t, getLocalizedWhatsAppLink } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onShowToast(
      'Message Received',
      `Thank you ${name}. Our atelier team has received your message and will respond via ${email} or WhatsApp shortly.`
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  const faqs = [
    {
      q: 'How does a custom clothing order work?',
      a: 'We begin with an initial consultation (usually via WhatsApp or our Custom Order form) where you share your vision, preferred colors, fabrics, and measurements. Once the design is confirmed, we draft your individual pattern, cut and sew the garment in-house, inspect it for quality, and deliver it to your address.'
    },
    {
      q: 'Can I request adjustments to existing collection pieces?',
      a: 'Yes. Every design in our collection can be modified. You can customize the length/hemline, adjust strap widths or necklines, choose alternative fabrics, or have it cut to your exact body measurements.'
    },
    {
      q: 'How are measurements taken if I order online?',
      a: 'We provide an easy, step-by-step measurement guide via WhatsApp. All you need is a flexible tailor measuring tape, or our designer can guide you through a quick video call.'
    },
    {
      q: 'What is your turnaround and delivery policy?',
      a: 'Because our garments are sewn by hand with rigorous finishing, production times vary based on the complexity of the design and our atelier queue. Exact timelines and delivery details are provided and agreed upon during consultation.'
    },
    {
      q: 'Where is the atelier located?',
      a: `Our design and sewing atelier is based in ${BRAND_CONFIG.location}. We deliver completed orders to clients locally and worldwide.`
    }
  ];

  return (
    <div className="bg-[#FDFBF7] text-[#111] min-h-screen pb-24">
      {/* Header Banner */}
      <section className="bg-[#111111] text-[#FDFBF7] py-20 sm:py-28 border-b border-[#222]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.contact.tag}</span>
          </div>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl md:text-7xl font-normal tracking-tight">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-xs sm:text-sm text-[#D5CEBF] font-light max-w-xl mx-auto leading-relaxed">
            {t.contact.subtitle}
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Direct Channels & WhatsApp Primary Box */}
          <div className="lg:col-span-5 space-y-6">
            {/* Primary WhatsApp Card */}
            <div className="bg-[#111] text-[#FDFBF7] p-8 border border-[#333] shadow-xl">
              <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest text-[#B89569] font-semibold mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                <span>{t.contact.fastestResponse}</span>
              </div>
              <h3 className="font-serif-luxury text-3xl font-medium">
                {t.contact.whatsappTitle}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#A8A49D] font-light leading-relaxed">
                {t.contact.whatsappDesc}
              </p>
              <div className="mt-6">
                <a
                  href={getLocalizedWhatsAppLink('general')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center space-x-2 py-4 bg-[#FDFBF7] text-[#111] hover:bg-[#B89569] hover:text-[#FDFBF7] transition-colors text-xs uppercase tracking-[0.2em] font-medium shadow-md"
                >
                  <span>{t.nav.chatWhatsapp}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
              <div className="mt-4 text-[11px] text-center text-[#736E67] font-light">
                {t.contact.directLine} {BRAND_CONFIG.whatsappNumber}
              </div>
            </div>

            {/* Atelier Info Cards */}
            <div className="bg-[#F4EFEB] p-8 border border-[#E8E2D9] space-y-6">
              <div className="flex items-start space-x-4">
                <MapPin className="w-5 h-5 text-[#B89569] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                    {t.contact.studioLocation}
                  </h4>
                  <p className="text-xs text-[#736E67] font-light mt-1">
                    {BRAND_CONFIG.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-t border-[#E8E2D9] pt-4">
                <Mail className="w-5 h-5 text-[#B89569] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                    {t.contact.emailLabel}
                  </h4>
                  <p className="text-xs text-[#736E67] font-light mt-1">
                    {BRAND_CONFIG.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-t border-[#E8E2D9] pt-4">
                <InstagramIcon className="w-5 h-5 text-[#B89569] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                    Instagram
                  </h4>
                  <a
                    href={`https://instagram.com/${BRAND_CONFIG.instagramHandle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#736E67] hover:text-[#111] font-light mt-1 inline-flex items-center space-x-1"
                  >
                    <span>{BRAND_CONFIG.instagramHandle}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#B89569]" />
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4 border-t border-[#E8E2D9] pt-4">
                <TikTokIcon className="w-5 h-5 text-[#B89569] mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                    TikTok
                  </h4>
                  <a
                    href={`https://tiktok.com/@${BRAND_CONFIG.tiktokHandle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#736E67] hover:text-[#111] font-light mt-1 inline-flex items-center space-x-1"
                  >
                    <span>{BRAND_CONFIG.tiktokHandle}</span>
                    <ArrowUpRight className="w-3 h-3 text-[#B89569]" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Message Form & FAQ */}
          <div className="lg:col-span-7 space-y-12">
            {/* Inquiry Form */}
            <div className="bg-white p-6 sm:p-10 border border-[#E8E2D9] shadow-sm">
              <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#111] mb-2">
                {t.contact.sendMsgTitle}
              </h3>
              <p className="text-xs text-[#736E67] font-light mb-8">
                {t.contact.sendMsgSubtitle}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.contact.nameLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Elena Vance"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.contact.emailInputLabel}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="elena@example.com"
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] px-3.5 py-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider font-semibold text-[#111] mb-1.5">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what you would like to know about our collection or custom designs..."
                    className="w-full bg-[#FDFBF7] border border-[#D5CEBF] p-3 text-xs text-[#111] focus:outline-hidden focus:border-[#111]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#111] text-[#FDFBF7] hover:bg-[#B89569] transition-colors text-xs uppercase tracking-[0.2em] font-medium inline-flex items-center justify-center space-x-2 cursor-pointer shadow-md"
                  >
                    <span>{t.contact.sendBtn}</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </div>

            {/* FAQ Accordion */}
            <div>
              <div className="mb-6">
                <span className="text-[10px] uppercase tracking-widest text-[#B89569] font-medium block mb-1">
                  {t.contact.faqTag}
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl text-[#111]">
                  {t.contact.faqTitle}
                </h3>
              </div>

              <div className="space-y-3">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div
                      key={index}
                      className="border border-[#E8E2D9] bg-[#FDFBF7] transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : index)}
                        className="w-full text-left p-4 sm:p-5 flex items-center justify-between space-x-4 cursor-pointer"
                      >
                        <span className="text-xs uppercase tracking-wider font-semibold text-[#111]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-[#736E67] transition-transform duration-200 shrink-0 ${
                            isOpen ? 'rotate-180 text-[#111]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-5 sm:px-5 text-xs text-[#736E67] font-light leading-relaxed border-t border-[#E8E2D9]/60 pt-3">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
