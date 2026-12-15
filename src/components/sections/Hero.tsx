import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { SIGNUP_URL, WHATSAPP_URL } from '@/config/site';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-brand-600 text-white">
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20 pb-40 sm:pb-52 text-center">
        <h1 className="hero-in [animation-delay:80ms] flex justify-center">
          <img src="/logo-white.png" alt="PAYNTTAX" className="h-14 sm:h-20 lg:h-28 w-auto" />
        </h1>
        <div className="hero-in [animation-delay:160ms] mt-8 text-lg text-brand-100 max-w-2xl mx-auto leading-relaxed">
          <p className="font-semibold text-white">• End to End Enterprise Suite •</p>
          <p>Simplify your business operations and accelerate growth with powerful tools</p>
          <p>Connect with us for a Demo</p>
        </div>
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
        <p className="hero-in [animation-delay:400ms] mt-3 text-sm text-brand-200">
          Looking for event entry passes?{' '}
          <Link to="/features?product=qr" className="underline underline-offset-2 hover:text-white">QR Entry Pass System</Link>
        </p>
      </div>
    </section>
  );
}
