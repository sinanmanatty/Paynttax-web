import { Link } from 'react-router-dom';
import { BookOpen, Boxes, ChartColumn, Cloud, Coins, Languages, Layers, Percent, Receipt, Repeat, Rocket, Settings2, ShieldCheck, UserPlus } from 'lucide-react';
import { CTABand, PageHeader, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';
import { FlowVisual } from '../components/ui/FlowVisual';
import { Reveal } from '../components/ui/Motion';

const BELIEFS = [
  { icon: Repeat, title: 'Enter it once', text: 'A bill at the counter updates stock, ledgers and tax together. Nobody re-types the same sale.' },
  { icon: Layers, title: 'Fit the business', text: 'A restaurant sees tables and KOT. A supermarket sees barcodes and batches. A laundry sees orders and piece tags.' },
  { icon: ShieldCheck, title: 'Control who does what', text: 'Role-based permissions decide what each user can open. Activity and audit reports show who changed what.' },
];

const REGION = [
  { icon: Percent, title: 'GST and VAT', text: 'Tax models for India and the GCC.' },
  { icon: Coins, title: 'Local currency', text: 'Each company works in its own currency.' },
  { icon: Languages, title: 'Three languages', text: 'English, Arabic and Hindi.' },
  { icon: Cloud, title: 'Cloud based', text: 'Open it from any browser, at any branch.' },
];

const STEPS = [
  { icon: UserPlus, title: 'Sign up', text: 'Create your company with an email and mobile number. The trial starts at once.' },
  { icon: Settings2, title: 'Set up', text: 'Add your items or services, customers and suppliers. Enter opening balances.' },
  { icon: Rocket, title: 'Start billing', text: 'Take the first bill or order. Accounts and reports update from that moment.' },
];

const ONE_BILL = [
  { text: 'Bill saved at the counter', icon: Receipt },
  { text: 'Stock reduced', icon: Boxes },
  { text: 'Posted to the ledger', icon: BookOpen },
  { text: 'Shown in the tax report', icon: Percent },
  { text: 'Counted in Profit & Loss', icon: ChartColumn },
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An ERP that small and mid-size businesses can run themselves."
        sub="PAYNTTAX puts billing, stock and accounting in one cloud system, for shops, supermarkets, restaurants, laundries and trading businesses."
        icons={[Receipt, Boxes, ChartColumn]}
      />

      <Section>
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <SectionHeading eyebrow="One entry" title="One bill, every book updated" sub="This is the idea the whole product is built around. Nobody types the same sale twice." />
            <Link to="/features" className={btnOutline}>See all features</Link>
          </Reveal>
          <FlowVisual steps={ONE_BILL} label="What one bill updates" />
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading center eyebrow="Our mission" title="Run a business without juggling five tools" sub="Small and mid-size businesses should not need an IT team to keep billing, stock and accounts in step. PAYNTTAX is built so the owner and the counter staff can run it themselves." />
        <div className="grid md:grid-cols-3 gap-4">
          {BELIEFS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl bg-white p-6 ring-1 ring-slate-200">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white"><b.icon className="h-6 w-6" /></span>
                <h3 className="mt-4 font-semibold text-slate-900">{b.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading center eyebrow="Where we work" title="Built for India and the GCC" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {REGION.map((r) => (
            <div key={r.title} className="rounded-xl border border-slate-200 p-5 text-center">
              <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><r.icon className="h-5 w-5" /></span>
              <h3 className="mt-3 font-semibold text-slate-900">{r.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{r.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading center title="What we offer" />
        <div className="grid md:grid-cols-2 gap-4">
          <Link to="/features" className="block rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand-400 hover:shadow-lg transition-all">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-600">ERP</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">PAYNTTAX ERP</h3>
            <p className="mt-2 text-slate-600">Cloud ERP for accounting, inventory and POS.</p>
          </Link>
          <Link to="/features?product=qr" className="block rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand-400 hover:shadow-lg transition-all">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-600">QR</p>
            <h3 className="mt-1 text-xl font-bold text-slate-900">QR Entry Pass System</h3>
            <p className="mt-2 text-slate-600">Secure QR passes for events, with phone scanning at the gate.</p>
          </Link>
        </div>
      </Section>

      <Section>
        <SectionHeading center eyebrow="Getting started" title="From signup to first invoice" />
        <ol className="grid md:grid-cols-3 gap-8 md:gap-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative">
              {i < STEPS.length - 1 && (
                <span className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-brand-200 md:block" aria-hidden="true" />
              )}
              <Reveal delay={i * 0.2} className="relative text-center">
                <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-600 text-white ring-8 ring-white">
                  <s.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">
                  {i + 1}. {s.title}
                </h3>
                <p className="mx-auto mt-2 max-w-xs text-sm text-slate-600 leading-relaxed">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex justify-center">
          <Link to="/contact" className={btnOutline}>Talk to us</Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
