import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SIGNUP_URL, WHATSAPP_URL } from '@/config/site';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-navy-900 text-white">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-40 sm:pb-52 text-center">
        <p className="hero-in text-sm font-semibold text-brand-200">Cloud ERP for accounting, inventory and POS</p>
        <h1 className="hero-in [animation-delay:80ms] mt-5 text-[2rem] sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-white text-balance">
          Run billing, stock and accounts from one ERP.
        </h1>
        <p className="hero-in [animation-delay:160ms] mt-6 text-lg text-brand-100 max-w-2xl mx-auto leading-relaxed">
          PAYNTTAX gives retail, supermarkets, cafes and restaurants one system for POS, purchase,
          inventory, accounting and reports. Built for businesses in India and the GCC.
        </p>
        <div className="hero-in [animation-delay:240ms] mt-9 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
          <a
            href={SIGNUP_URL}
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-lg bg-white text-brand-700 font-semibold shadow hover:bg-brand-50 transition-colors"
          >
            Start free trial
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg border border-white/40 font-semibold text-white hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
        </div>
        <p className="hero-in [animation-delay:320ms] mt-4 text-sm text-brand-200">
          14-day free trial. No card needed.{' '}
          <Link to="/pricing" className="underline underline-offset-2 hover:text-white">See pricing</Link>
        </p>
      </div>
    </section>
  );
}
