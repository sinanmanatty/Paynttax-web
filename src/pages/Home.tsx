import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Hero } from '../components/sections/Hero';
import { ScreenShowcase } from '../components/sections/ScreenShowcase';
import { BusinessStrip } from '../components/sections/BusinessStrip';
import { BusinessTabs } from '../components/sections/BusinessTabs';
import { StatsBand } from '../components/sections/StatsBand';
import { Reveal } from '../components/ui/Motion';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { Card, CTABand, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';
import { cn } from '@/lib/utils';
import { MODULES } from '@/data/modules';
import { PRICING_IS_PLACEHOLDER } from '@/data/plans';
import { useLivePlans } from '@/lib/livePlans';
import { SHOTS } from '@/config/site';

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
  const { plans: PLANS, live, trialDays } = useLivePlans();
  return (
    <>
      <Hero />
      <ScreenShowcase />
      <BusinessStrip />

      <Section>
        <SectionHeading
          eyebrow="Modules"
          title="Everything a business runs on, in one system"
          sub="Your business type decides which modules you see. They share one set of customers and ledgers."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {MODULES.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 0.08} className="h-full">
            <Link
              to={`/features#${m.id}`}
              className="group block h-full rounded-lg border border-slate-200 bg-white p-5 hover:border-brand-400 hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="h-12 w-12 shrink-0 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center transition-all group-hover:bg-brand-600 group-hover:text-white group-hover:-rotate-6">
                  <m.icon className="h-6 w-6" />
                </span>
                <h3 className="font-semibold text-slate-900">{m.name}</h3>
                <ArrowRight className="ml-auto h-4 w-4 text-slate-300 group-hover:text-brand-600 transition-colors" />
              </div>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{m.summary}</p>
            </Link>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section tone="muted" className="overflow-hidden">
        <div className="space-y-16">
          {HIGHLIGHTS.map((h, i) => (
            <div key={h.title} className="grid lg:grid-cols-2 gap-10 items-center">
              <Reveal x={i % 2 === 1 ? 32 : -32} y={0} className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{h.title}</h2>
                <p className="mt-3 text-slate-600 leading-relaxed">{h.text}</p>
                <ul className="mt-5 space-y-2">
                  {h.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-slate-700">
                      <Check className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={0.1}>
                <BrowserFrame src={h.shot.src} label={h.shot.label} className="shadow-lg" />
              </Reveal>
            </div>
          ))}
        </div>
      </Section>

      <BusinessTabs />

      <StatsBand trialDays={trialDays} />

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
