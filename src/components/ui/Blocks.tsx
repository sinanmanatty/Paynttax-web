import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SIGNUP_URL, WHATSAPP_URL } from '@/config/site';

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>{children}</div>;
}

export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="bg-gradient-to-br from-brand-700 via-brand-800 to-navy-900 text-white">
      <Container className="py-14 lg:py-20">
        <p className="text-xs font-bold tracking-widest uppercase text-brand-200">{eyebrow}</p>
        <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-white max-w-3xl leading-tight">{title}</h1>
        {sub && <p className="mt-4 text-lg text-brand-100 max-w-2xl leading-relaxed">{sub}</p>}
      </Container>
    </section>
  );
}

export function Section({
  children,
  className,
  tone = 'white',
  id,
}: {
  children: ReactNode;
  className?: string;
  tone?: 'white' | 'muted';
  id?: string;
}) {
  return (
    <section id={id} className={cn('py-16 lg:py-20 scroll-mt-20', tone === 'muted' ? 'bg-slate-50' : 'bg-white', className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  sub,
  center,
}: {
  eyebrow?: string;
  title: string;
  sub?: string;
  center?: boolean;
}) {
  return (
    <div className={cn('max-w-2xl mb-10', center && 'mx-auto text-center')}>
      {eyebrow && <p className="text-xs font-bold tracking-widest uppercase text-brand-600">{eyebrow}</p>}
      <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900">{title}</h2>
      {sub && <p className="mt-3 text-slate-600 leading-relaxed">{sub}</p>}
    </div>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('rounded-lg border border-slate-200 bg-white p-6', className)}>{children}</div>;
}

export const btnPrimary =
  'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-600 text-white font-semibold hover:bg-brand-700 transition-colors';
export const btnOutline =
  'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-800 font-semibold hover:bg-slate-50 transition-colors';

export function CTABand() {
  return (
    <section className="bg-navy-900 text-white">
      <Container className="py-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Try PAYNTTAX free for 14 days.</h2>
          <p className="mt-2 text-slate-300">Every module open. No card needed. Your data stays when you subscribe.</p>
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4">
          <a href={SIGNUP_URL} className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-white text-brand-700 font-semibold hover:bg-brand-50 transition-colors">
            Start free trial
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors"
          >
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <Link to="/pricing" className="inline-flex items-center justify-center px-2 py-3 text-slate-300 font-medium hover:text-white transition-colors">
            See pricing
          </Link>
        </div>
      </Container>
    </section>
  );
}
