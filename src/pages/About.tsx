import { Link } from 'react-router-dom';
import { Repeat, ShieldCheck, Layers, Globe } from 'lucide-react';
import { Card, CTABand, PageHeader, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';

const PRINCIPLES = [
  {
    icon: Repeat,
    title: 'Enter it once',
    text: 'A bill at the counter updates stock, ledgers and tax together. Staff never re-key the same sale into a second system.',
  },
  {
    icon: Layers,
    title: 'Fit the business type',
    text: 'A restaurant sees tables and KOT. A hypermarket sees serial numbers. Each business gets the screens it needs and no others.',
  },
  {
    icon: ShieldCheck,
    title: 'Control who does what',
    text: 'Role-based permissions decide what each user can open. User Activity and Audit reports show who changed what.',
  },
  {
    icon: Globe,
    title: 'Built for India and the GCC',
    text: 'GST and VAT tax models, local currency per company, and an interface in English, Arabic and Hindi.',
  },
];

const STEPS = [
  { n: '1', title: 'Sign up', text: 'Create your company with an email and mobile number. The trial starts at once.' },
  { n: '2', title: 'Set up', text: 'Add items, customers and suppliers, or bring them in with the import wizard. Enter opening stock.' },
  { n: '3', title: 'Start billing', text: 'Open a counter and bill. Stock, accounts and reports update from the first invoice.' },
];

const PROBLEMS = [
  ['Billing in one tool, accounts in another', 'One system. Sales post to the books as they happen.'],
  ['Stock counts that never match', 'Every sale, purchase, return and transfer moves stock in the same entry.'],
  ['Month-end spent exporting spreadsheets', 'Profit & Loss, Balance Sheet and tax reports read live data.'],
  ['No record of who changed a bill', 'Activity and audit logs on every user.'],
];

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="An ERP that small and mid-size businesses can run themselves."
        sub="PAYNTTAX puts billing, stock and accounting in one cloud system, for shops, supermarkets, restaurants and trading businesses."
      />

      <Section>
        <SectionHeading eyebrow="Why it exists" title="The problems it replaces" />
        <div className="overflow-hidden rounded-lg border border-slate-200">
          <div className="hidden sm:grid grid-cols-2 bg-slate-100 text-sm font-semibold text-slate-700">
            <div className="px-5 py-3">Before</div>
            <div className="px-5 py-3 border-l border-slate-200">With PAYNTTAX</div>
          </div>
          {PROBLEMS.map(([before, after]) => (
            <div key={before} className="grid sm:grid-cols-2 border-t first:border-t-0 sm:first:border-t border-slate-200 text-sm">
              <div className="px-4 sm:px-5 pt-4 pb-2 sm:pb-4 text-slate-600">
                <span className="sm:hidden block text-xs font-semibold uppercase tracking-wide text-slate-400 mb-1">Before</span>
                {before}
              </div>
              <div className="px-4 sm:px-5 pt-2 pb-4 sm:pt-4 sm:border-l border-slate-200 text-slate-900 font-medium">
                <span className="sm:hidden block text-xs font-semibold uppercase tracking-wide text-brand-600 mb-1">With PAYNTTAX</span>
                {after}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading eyebrow="How it is built" title="Four rules behind the product" />
        <div className="grid sm:grid-cols-2 gap-4">
          {PRINCIPLES.map((p) => (
            <Card key={p.title}>
              <p.icon className="h-6 w-6 text-brand-600" />
              <h3 className="mt-3 font-semibold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{p.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Getting started" title="From signup to first invoice" />
        <div className="grid md:grid-cols-3 gap-4">
          {STEPS.map((s) => (
            <Card key={s.n}>
              <span className="h-9 w-9 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center">{s.n}</span>
              <h3 className="mt-4 font-semibold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.text}</p>
            </Card>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/features" className={btnOutline}>See all features</Link>
          <Link to="/contact" className={btnOutline}>Talk to us</Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
