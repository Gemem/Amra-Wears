import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { LookbookEntry } from '../../data/lookbook';

interface LightboxProps {
  isOpen: boolean;
  entries: LookbookEntry[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  isOpen,
  entries,
  currentIndex,
  onClose,
  onNavigate
}) => {
  const current = entries[currentIndex];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        onNavigate((currentIndex + 1) % entries.length);
      }
      if (e.key === 'ArrowLeft') {
        onNavigate((currentIndex - 1 + entries.length) % entries.length);
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, entries.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#0B0B0C]/95 backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 select-none text-[#FDFBF7]"
      onClick={onClose}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between z-10" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-baseline space-x-3">
          <span className="font-serif-luxury text-xl tracking-wide">{current.title}</span>
          <span className="text-xs uppercase tracking-widest text-[#9E9A93]">{current.season}</span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-xs tracking-widest text-[#9E9A93]">
            {String(currentIndex + 1).padStart(2, '0')} / {String(entries.length).padStart(2, '0')}
          </span>
          <button 
            onClick={onClose}
            className="p-2 text-[#9E9A93] hover:text-[#FFF] transition-colors cursor-pointer"
            aria-label="Close Lightbox"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Image Area */}
      <div 
        className="flex-1 flex items-center justify-center relative my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onNavigate((currentIndex - 1 + entries.length) % entries.length)}
          className="absolute left-2 sm:left-6 z-20 p-3 bg-black/40 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer backdrop-blur-xs"
          aria-label="Previous Look"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <img 
          src={current.image} 
          alt={current.title}
          className="max-h-[75vh] max-w-[90vw] object-contain shadow-2xl transition-all duration-300"
        />

        <button
          onClick={() => onNavigate((currentIndex + 1) % entries.length)}
          className="absolute right-2 sm:right-6 z-20 p-3 bg-black/40 hover:bg-black/80 text-white rounded-full transition-all cursor-pointer backdrop-blur-xs"
          aria-label="Next Look"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom Editorial Caption & Details */}
      <div 
        className="max-w-3xl mx-auto text-center px-4 z-10" 
        onClick={(e) => e.stopPropagation()}
      >
        {current.quote && (
          <p className="font-serif-luxury italic text-lg sm:text-xl text-[#E8E2D9] mb-1">
            {current.quote}
          </p>
        )}
        <p className="text-xs sm:text-sm text-[#A8A49D] font-light max-w-xl mx-auto">
          {current.caption}
        </p>
        <p className="text-[11px] uppercase tracking-widest text-[#B89569] mt-2">
          {current.details}
        </p>
      </div>
    </div>
  );
};
