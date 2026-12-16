import { Phone, MessageCircle, Sparkles } from 'lucide-react';
import { PARIKH_CONTACT, WHATSAPP_MESSAGES, buildWhatsAppUrl } from '../data/instituteData';

interface FloatingActionsProps {
  onBookDemo: () => void;
}

export function FloatingActions({ onBookDemo }: FloatingActionsProps) {
  return (
    <>
      {/* Desktop Floating Action Pill */}
      <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-2.5">
        <a
          href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.demo)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Parikh Sir"
          className="group inline-flex items-center gap-2.5 rounded-full bg-[#15803D] text-white pl-4 pr-5 py-3 shadow-[0_12px_30px_rgba(21,128,61,0.35)] hover:bg-[#166534] hover:-translate-y-0.5 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="text-xs font-bold tracking-wide">WhatsApp Parikh Sir</span>
        </a>

        <a
          href={PARIKH_CONTACT.phoneHref}
          aria-label="Call Parikh Sir"
          className="inline-flex items-center gap-2 rounded-full bg-[#101B35] dark:bg-[#16264B] text-white border border-[#D6B46A]/55 px-4 py-2.5 shadow-[0_10px_28px_rgba(16,27,53,0.35)] hover:bg-[#244B91] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#D6B46A]" />
          <span className="text-xs font-semibold">{PARIKH_CONTACT.phoneDisplay}</span>
        </a>
      </div>

      {/* Mobile Compact Bottom Bar */}
      <nav
        aria-label="Mobile Quick Contact Actions"
        className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-[#101B35]/95 dark:bg-[#0D1730]/95 backdrop-blur-lg border border-[#D6B46A]/40 shadow-[0_12px_35px_rgba(0,0,0,0.35)] p-1.5 grid grid-cols-3 gap-1.5"
      >
        <a
          href={PARIKH_CONTACT.phoneHref}
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs font-semibold text-white bg-white/8 active:bg-white/15"
        >
          <Phone className="w-3.5 h-3.5 text-[#D6B46A]" />
          <span>Call</span>
        </a>

        <a
          href={buildWhatsAppUrl(PARIKH_CONTACT.whatsappRaw, WHATSAPP_MESSAGES.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs font-semibold text-white bg-[#15803D] active:bg-[#166534]"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookDemo}
          className="flex items-center justify-center gap-1.5 rounded-xl py-2.5 px-2 text-xs font-bold text-[#101B35] bg-[#D6B46A] cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Free Demo</span>
        </button>
      </nav>
    </>
  );
}
