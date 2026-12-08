import { Link } from 'react-router-dom';
import {
  BadgeCheck, BookOpen, Boxes, ChartColumn, Check, Globe, Layers, Percent, Receipt, Repeat,
  Rocket, Settings2, ShieldCheck, UserPlus, X,
} from 'lucide-react';
import { CTABand, PageHeader, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';
import { BusinessArt } from '../components/ui/BusinessArt';
import { FlowVisual } from '../components/ui/FlowVisual';
import { Reveal } from '../components/ui/Motion';
import { SOLUTIONS } from '@/data/solutions';

const PRINCIPLES = [
  {
    icon: Repeat,
    tone: 'bg-brand-600',
    title: 'Enter it once',
    text: 'A bill at the counter updates stock, ledgers and tax together. Staff never re-key the same sale into a second system.',
  },
  {
    icon: Layers,
    tone: 'bg-emerald-600',
    title: 'Fit the business type',
    text: 'A restaurant sees tables and KOT. A hypermarket sees serial numbers. A laundry sees orders and piece tags.',
  },
  {
    icon: ShieldCheck,
    tone: 'bg-amber-500',
    title: 'Control who does what',
    text: 'Role-based permissions decide what each user can open. User Activity and Audit reports show who changed what.',
  },
  {
    icon: Globe,
    tone: 'bg-violet-600',
    title: 'Built for India and the GCC',
    text: 'GST and VAT tax models, local currency per company, and an interface in English, Arabic and Hindi.',
  },
];

const STEPS = [
  { icon: UserPlus, title: 'Sign up', text: 'Create your company with an email and mobile number. The trial starts at once.' },
  { icon: Settings2, title: 'Set up', text: 'Add your items or services, customers and suppliers. Enter opening balances.' },
  { icon: Rocket, title: 'Start billing', text: 'Take the first bill or order. Accounts and reports update from that moment.' },
];

const PROBLEMS = [
  ['Billing in one tool, accounts in another', 'One system. Sales post to the books as they happen.'],
  ['Stock counts that never match', 'Every sale, purchase, return and transfer moves stock in the same entry.'],
  ['Month-end spent exporting spreadsheets', 'Profit & Loss, Balance Sheet and tax reports read live data.'],
  ['No record of who changed a bill', 'Activity and audit logs on every user.'],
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
        icons={[Receipt, BadgeCheck, Globe, ShieldCheck]}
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
        <SectionHeading center eyebrow="Why it exists" title="The problems it replaces" />
        <div className="grid md:grid-cols-2 gap-5">
          {PROBLEMS.map(([before, after], i) => (
            <Reveal key={before} delay={(i % 2) * 0.1} className="h-full">
              <div className="h-full rounded-2xl bg-white p-5 shadow-md ring-1 ring-slate-200">
                <p className="flex items-start gap-3 text-sm text-slate-500">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-rose-100 text-rose-600">
                    <X className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span><span className="sr-only">Before: </span>{before}</span>
                </p>
                <p className="mt-4 flex items-start gap-3 border-t border-slate-100 pt-4 font-semibold text-slate-900">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span><span className="sr-only">With PAYNTTAX: </span>{after}</span>
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading center eyebrow="Who it is for" title="Set up for how you trade" />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
          {SOLUTIONS.map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 0.08} className="h-full">
              <Link
                to={`/solutions#${s.id}`}
                className="group block h-full rounded-2xl border border-slate-200 p-4 text-center transition-all hover:border-brand-400 hover:shadow-lg"
              >
                <BusinessArt id={s.id} className="mx-auto w-full max-w-[13rem]" />
                <h3 className="mt-3 font-semibold text-slate-900">{s.name}</h3>
                <p className="mt-1 text-sm text-slate-600">{s.tagline}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading center eyebrow="How it is built" title="Four rules behind the product" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <div className="h-full rounded-2xl bg-white p-6 shadow-md ring-1 ring-slate-200 transition-transform hover:-translate-y-1">
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl text-white ${p.tone}`}>
                  <p.icon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            </Reveal>
          ))}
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
