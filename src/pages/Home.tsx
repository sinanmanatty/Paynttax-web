import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Hero } from '../components/sections/Hero';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { Card, CTABand, Container, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';
import { cn } from '@/lib/utils';
import { MODULES } from '@/data/modules';
import { SOLUTIONS } from '@/data/solutions';
import { PRICING_IS_PLACEHOLDER } from '@/data/plans';
import { useLivePlans } from '@/lib/livePlans';
import { SHOTS } from '@/config/site';

const FACTS = ['14-day free trial', 'No card needed', 'GST and VAT ready', 'Multi-branch', 'English, Arabic, Hindi'];

const HIGHLIGHTS = [
  {
    title: 'One entry, every book updated',
    text: 'A sale at the counter reduces stock, posts to the ledger and shows in the tax report. Nothing is entered twice.',
    points: ['Stock, ledgers and tax move together', 'Returns reverse the original entry', 'Reports read live data'],
    shot: { src: SHOTS.reports, label: 'Reports' },
  },
  {
    title: 'Stock you can trust',
    text: 'Track items by batch and expiry, or by serial number. See what is in each branch, warehouse and location.',
    points: ['Batch and expiry tracking', 'Serial-numbered units', 'Transfers between branches'],
    shot: { src: SHOTS.stock, label: 'Stock' },
  },
  {
    title: 'Built for the restaurant floor',
    text: 'Waiters order at the table, the kitchen sees it at once, and the bill is ready when the guest is.',
    points: ['KOT and Kitchen Display', 'Tables, floors and sections', 'Dine-in, takeaway, delivery, online'],
    shot: { src: SHOTS.pos, label: 'POS' },
  },
];

export default function Home() {
  const { plans: PLANS, live } = useLivePlans();
  return (
    <>
      <Hero />

      <div className="border-b border-slate-200 bg-white">
        <Container className="py-5 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-slate-600">
          {FACTS.map((f) => (
            <span key={f} className="inline-flex items-center gap-2">
              <Check className="h-4 w-4 text-brand-600" /> {f}
            </span>
          ))}
        </Container>
      </div>

      <Section>
        <SectionHeading
          eyebrow="Modules"
          title="Everything a business runs on, in one system"
          sub="Each module works on its own. Together they share one set of items, customers and ledgers."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((m) => (
            <Link
              key={m.id}
              to={`/features#${m.id}`}
              className="group rounded-lg border border-slate-200 bg-white p-5 hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="h-10 w-10 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center">
                  <m.icon className="h-5 w-5" />
                </span>
                <h3 className="font-semibold text-slate-900">{m.name}</h3>
                <ArrowRight className="ml-auto h-4 w-4 text-slate-300 group-hover:text-brand-600 transition-colors" />
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{m.summary}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="space-y-16">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.title} className="grid lg:grid-cols-2 gap-10 items-center">
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{h.title}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{h.text}</p>
                <ul className="mt-5 space-y-2">
                  {h.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-slate-700">
                      <Check className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <BrowserFrame src={h.shot.src} label={h.shot.label} className="shadow-lg" />
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading
          eyebrow="Solutions"
          title="Set up for your kind of business"
          sub="Choose a business type at signup. PAYNTTAX shows the screens that type needs."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {SOLUTIONS.map((s) => (
            <Link
              key={s.id}
              to={`/solutions#${s.id}`}
              className="rounded-lg border border-slate-200 p-5 hover:border-brand-400 hover:shadow-sm transition-all"
            >
              <s.icon className="h-6 w-6 text-brand-600" />
              <h3 className="mt-3 font-semibold text-slate-900">{s.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{s.tagline}</p>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <SectionHeading eyebrow="Pricing" title="Simple yearly plans" sub="Start with a free trial. Pick a plan when you are ready." />
          <Link to="/pricing" className={btnOutline}>
            Compare plans <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className={cn('grid gap-4 sm:grid-cols-2', PLANS.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
          {PLANS.map((p) => (
            <Card key={p.id} className={p.featured ? 'border-brand-600 ring-1 ring-brand-600' : ''}>
              <h3 className="font-semibold text-slate-900">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
              <p className="mt-4 text-sm text-slate-700">
                {p.users} · {p.branches} · {p.warehouses}
              </p>
            </Card>
          ))}
        </div>
        {PRICING_IS_PLACEHOLDER && !live && <p className="mt-4 text-xs text-slate-500">Plans shown are provisional.</p>}
      </Section>

      <CTABand />
    </>
  );
}
