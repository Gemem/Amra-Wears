import React from 'react';
import { Sparkles, MessageSquare, Scissors, ShieldCheck, PackageCheck, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface HowItWorksProps {
  onStartOrder: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onStartOrder }) => {
  const { t } = useLanguage();

  const steps = [
    {
      num: '01',
      title: t.howItWorks.steps.s1Title,
      desc: t.howItWorks.steps.s1Desc,
      icon: Sparkles
    },
    {
      num: '02',
      title: t.howItWorks.steps.s2Title,
      desc: t.howItWorks.steps.s2Desc,
      icon: MessageSquare
    },
    {
      num: '03',
      title: t.howItWorks.steps.s3Title,
      desc: t.howItWorks.steps.s3Desc,
      icon: Scissors
    },
    {
      num: '04',
      title: t.howItWorks.steps.s4Title,
      desc: t.howItWorks.steps.s4Desc,
      icon: ShieldCheck
    },
    {
      num: '05',
      title: t.howItWorks.steps.s5Title,
      desc: t.howItWorks.steps.s5Desc,
      icon: PackageCheck
    }
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#111111] text-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-24">
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#B89569] font-medium block mb-3">
            {t.howItWorks.tag}
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl font-normal tracking-tight">
            {t.howItWorks.title}
          </h2>
          <p className="mt-4 text-xs sm:text-sm text-[#9E9A93] font-light leading-relaxed">
            {t.howItWorks.subtitle}
          </p>
        </div>

        {/* 5-Step Process Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div 
                key={step.num}
                className="relative bg-[#18181A] p-6 border border-[#282828] flex flex-col justify-between group hover:border-[#B89569] transition-colors duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-serif-luxury text-2xl text-[#B89569] font-light tracking-wider">
                      {step.num}
                    </span>
                    <Icon className="w-4 h-4 text-[#736E67] group-hover:text-[#FDFBF7] transition-colors" />
                  </div>
                  <h3 className="text-xs uppercase tracking-[0.18em] font-semibold text-[#FDFBF7] mb-3 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#9E9A93] font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#262628] flex items-center justify-between text-[10px] text-[#736E67] uppercase tracking-widest">
                  <span>Step {step.num}</span>
                  <span className="group-hover:text-[#B89569] transition-colors">In-House</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={onStartOrder}
            className="inline-flex items-center space-x-3 px-8 py-4 bg-[#FDFBF7] text-[#111] hover:bg-[#B89569] hover:text-[#FDFBF7] transition-colors text-xs uppercase tracking-[0.2em] font-medium cursor-pointer shadow-xl group"
          >
            <span>{t.howItWorks.beginBtn}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
