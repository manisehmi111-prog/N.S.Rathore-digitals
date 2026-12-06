import type { FC } from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/siteConfig';

export const FloatingWhatsApp: FC = () => {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with N.S.Rathore Digitals on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-50 group inline-flex items-center gap-2.5 rounded-full border border-[#F5D76E]/70 bg-[#121212]/95 px-4 py-3 text-sm font-bold text-[#F5D76E] shadow-gold-strong backdrop-blur-md transition-all duration-300 hover:bg-gold-gradient hover:text-[#080808] hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5D76E]"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span
          className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4AF37]/40"
          aria-hidden="true"
        />
        <MessageCircle className="relative w-5 h-5" aria-hidden="true" />
      </span>
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
};
