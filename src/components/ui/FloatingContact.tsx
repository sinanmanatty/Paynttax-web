import { MessageCircle, Phone } from 'lucide-react';
import { SITE, WHATSAPP_URL } from '@/config/site';

export function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="h-14 w-14 rounded-full bg-emerald-500 text-white shadow-lg flex items-center justify-center hover:bg-emerald-600 transition-colors"
      >
        <MessageCircle className="h-7 w-7" />
      </a>
      <a
        href={`tel:${SITE.phone}`}
        aria-label="Call us"
        className="h-14 w-14 rounded-full bg-white text-brand-600 shadow-lg ring-1 ring-slate-200 flex items-center justify-center hover:bg-slate-50 transition-colors"
      >
        <Phone className="h-6 w-6" />
      </a>
    </div>
  );
}
