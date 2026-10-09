import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND_CONFIG } from '../config';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={BRAND_CONFIG.contact.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 w-14 h-14 rounded-full bg-[#2BAE9B] hover:bg-[#1E8274] text-[#FFFDF8] shadow-xl hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center border-2 border-[#FFFDF8] group"
      aria-label="Chat on WhatsApp with Capitabee Financial Services official loan officer"
      id="floating-whatsapp-button"
    >
      {/* Subtle background pulse ring */}
      <span className="absolute inset-0 rounded-full bg-[#2BAE9B] opacity-40 animate-ping pointer-events-none motion-reduce:hidden" />

      {/* Branded WhatsApp Icon */}
      <MessageCircle className="w-7 h-7 relative z-10 transition-transform group-hover:scale-110 group-hover:rotate-6" />
      <span className="sr-only">Chat on WhatsApp with Capitabee Financial Services (+91 8010886625)</span>

      {/* Hover Tooltip on desktop */}
      <span className="hidden md:group-hover:flex absolute right-16 bg-[#173B5E] text-[#FFFDF8] text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg whitespace-nowrap items-center gap-2 border border-[#D5A33A]/40 pointer-events-none animate-in fade-in slide-in-from-right-2 duration-200">
        <span className="w-2 h-2 rounded-full bg-[#D5A33A] animate-pulse"></span>
        <span>Chat with Loan Officer</span>
      </span>
    </a>
  );
};
