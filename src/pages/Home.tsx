import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Hero } from '../components/sections/Hero';
import { ProductChooser } from '../components/sections/ProductChooser';
import { ScreenShowcase } from '../components/sections/ScreenShowcase';
import { BusinessTabs } from '../components/sections/BusinessTabs';
import { Reveal } from '../components/ui/Motion';
import { CTABand, Section, SectionHeading, btnOutline } from '../components/ui/Blocks';
import { cn } from '@/lib/utils';
import { MODULES } from '@/data/modules';
import { PRICING_IS_PLACEHOLDER } from '@/data/plans';
import { useLivePlans } from '@/lib/livePlans';

export default function Home() {
  const { plans: PLANS, live } = useLivePlans();
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <>
      <Hero />
      <ScreenShowcase />
      <ProductChooser />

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

      <BusinessTabs />

      <Section tone="muted">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <SectionHeading eyebrow="Pricing" title="Simple yearly plans" sub="Start with a free trial. Pick a plan when you are ready." />
          <Link to="/pricing" className={btnOutline}>
            Compare plans <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className={cn('grid gap-4 sm:grid-cols-2', PLANS.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4')}>
          {PLANS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={(picked ?? (PLANS.find((x) => x.featured)?.id ?? null)) === p.id}
              onClick={() => setPicked(p.id)}
              className={cn('text-left rounded-lg border bg-white p-5 transition-all cursor-pointer hover:border-brand-400 hover:shadow-md', (picked ?? (PLANS.find((x) => x.featured)?.id ?? null)) === p.id ? 'border-brand-600 ring-2 ring-brand-600' : 'border-slate-200')}
            >
              <h3 className="font-semibold text-slate-900">{p.name}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
              <p className="mt-4 text-sm text-slate-700">
                {p.users} · {p.branches} · {p.warehouses}
              </p>
            </button>
          ))}
        </div>
        {PRICING_IS_PLACEHOLDER && !live && <p className="mt-4 text-xs text-slate-500">Plans shown are provisional.</p>}
      </Section>

      <CTABand />
    </>
  );
}
