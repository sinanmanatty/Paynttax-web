import { MessageCircle, Phone } from 'lucide-react';
import { SITE, WHATSAPP_URL } from '@/config/site';

export function FloatingContact() {
  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2 sm:gap-3">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-emerald-500 text-white shadow-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <a
        href={`tel:${SITE.phone}`}
        aria-label="Call us"
        className="h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white text-brand-600 shadow-lg ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
