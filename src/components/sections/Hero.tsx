import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SHOTS, SIGNUP_URL, WHATSAPP_URL } from '@/config/site';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-navy-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs sm:text-sm font-bold tracking-widest uppercase text-brand-200">
            Cloud ERP · Accounting · Inventory · POS
          </p>
          <h1 className="mt-5 text-[2rem] sm:text-4xl md:text-5xl xl:text-6xl font-bold leading-[1.1] text-white text-balance">
            Run billing, stock and accounts from one ERP.
          </h1>
          <p className="mt-6 text-lg text-brand-100 max-w-xl leading-relaxed">
            PAYNTTAX gives retail, supermarkets, cafes and restaurants one system for POS, purchase,
            inventory, accounting and reports. Built for businesses in India and the GCC.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4">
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
          <p className="mt-4 text-sm text-brand-200">
            14-day free trial. No card needed.{' '}
            <Link to="/pricing" className="underline underline-offset-2 hover:text-white">See pricing</Link>
          </p>
        </div>

        <div className="relative pb-10 lg:pb-0">
          <BrowserFrame src={SHOTS.dashboard} label="Dashboard" />
          <PhoneFrame src={SHOTS.mobile} label="Mobile" className="absolute right-0 sm:-right-2 -bottom-4 w-28 sm:w-36" />
          <BrowserFrame
            src={SHOTS.pos}
            label="POS"
            className="absolute -left-2 sm:-left-4 -bottom-6 w-40 sm:w-56 hidden sm:block"
          />
        </div>
      </div>
    </section>
  );
}
