import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string;
  subMessage?: string;
  isVisible: boolean;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, subMessage, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div 
      role="status" 
      aria-live="polite" 
      className="fixed bottom-6 right-6 z-50 max-w-md bg-[#121212] text-[#FDFBF7] p-4 shadow-2xl border border-[#333] transition-all transform duration-300 ease-out flex items-start space-x-3"
    >
      <CheckCircle2 className="w-5 h-5 text-[#C5A880] mt-0.5 shrink-0" />
      <div className="flex-1 pr-2">
        <p className="text-sm font-medium tracking-wide uppercase">{message}</p>
        {subMessage && <p className="text-xs text-[#A8A49D] mt-1 font-light">{subMessage}</p>}
      </div>
      <button 
        onClick={onClose}
        className="text-[#888] hover:text-[#FFF] p-1 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
