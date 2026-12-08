import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Building, Building2, CalendarCheck, Check, ChevronDown, CreditCard, Rocket, Store, TrendingUp, Users } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CTABand, PageHeader, Section, SectionHeading } from '../components/ui/Blocks';
import {
  COMPARE_ROWS,
  CURRENCIES,
  PRICING_FAQ,
  PRICING_IS_PLACEHOLDER,
  YEARLY_SAVING_PCT,
  type Currency,
} from '@/data/plans';
import { MODULES } from '@/data/modules';
import { signupUrlFor } from '@/config/site';
import { COUNTRY_FOR_CURRENCY, useLivePlans } from '@/lib/livePlans';
import { Reveal } from '../components/ui/Motion';

const PLAN_ICONS = [Store, TrendingUp, Building2, Building];

type Interval = 'yearly' | 'monthly';

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [interval, setInterval] = useState<Interval>('yearly');
  const [open, setOpen] = useState<number | null>(0);
  const [group, setGroup] = useState<string | null>(null);
  const [comparePlan, setComparePlan] = useState(1);
  const cur = CURRENCIES.find((c) => c.code === currency)!;
  const { plans: PLANS, taxFor, trialDays, live } = useLivePlans();
  const safeComparePlan = Math.min(comparePlan, Math.max(0, PLANS.length - 1));
  const tax = taxFor(currency, cur.tax);
  const taxText = tax.rate === null ? tax.label : `${tax.label} ${tax.rate}%`;
  const signupHref = signupUrlFor(COUNTRY_FOR_CURRENCY[currency]);
  const fmt = (n: number) =>
    Number.isFinite(n) ? `${cur.symbol}${Math.round(n).toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}` : 'Contact us';
  const yearly = interval === 'yearly';
  const rowValue = (planIndex: number, key: (typeof COMPARE_ROWS)[number]['key']) => PLANS[planIndex]?.[key] ?? '';

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Choose the right plan for your business"
        sub={`Plans do not lock modules. Start with a ${trialDays}-day free trial, no card needed.`}
        icons={[CreditCard, CalendarCheck, Users, Rocket]}
      />

      <Section>
        {/* Live prices come from the ERP; the warning is only for the offline fallback. */}
        {PRICING_IS_PLACEHOLDER && !live && (
          <div className="mb-8 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Sample pricing. Final plans and prices will be announced before launch.
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between mb-8">
          <div className="flex w-full sm:w-auto sm:inline-flex rounded-lg border border-slate-300 p-1 bg-white" role="tablist" aria-label="Country">
            {CURRENCIES.map((c) => (
              <button
                key={c.code}
                role="tab"
                aria-selected={currency === c.code}
                onClick={() => setCurrency(c.code)}
                className={cn(
                  'flex-1 sm:flex-none min-h-10 px-2 sm:px-4 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                  currency === c.code ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                <span className="hidden sm:inline">{c.label} </span>
                <span className="sm:hidden">{c.code}</span>
                <span className="hidden sm:inline">({c.code})</span>
              </button>
            ))}
          </div>

          <div className="flex w-full sm:w-auto sm:inline-flex rounded-lg border border-slate-300 p-1 bg-white" role="tablist" aria-label="Billing">
            {(['yearly', 'monthly'] as const).map((v) => (
              <button
                key={v}
                role="tab"
                aria-selected={interval === v}
                onClick={() => setInterval(v)}
                className={cn(
                  'flex-1 sm:flex-none min-h-10 px-4 py-1.5 rounded-md text-sm font-medium transition-colors whitespace-nowrap',
                  interval === v ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                {v === 'yearly' ? 'Yearly' : 'Monthly'}
                {v === 'yearly' && (
                  <span className={cn('ms-2 rounded-full px-2 py-0.5 text-xs font-semibold', interval === 'yearly' ? 'bg-white/20 text-white' : 'bg-brand-50 text-brand-700')}>
                    Save {YEARLY_SAVING_PCT}%
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-6 text-sm text-slate-500">
          Prices are per company, {yearly ? 'billed yearly' : 'billed monthly'}, exclusive of {taxText}.
        </p>

        <div className={cn('grid gap-5 sm:grid-cols-2 lg:gap-4 xl:gap-5', PLANS.length === 3 ? 'lg:grid-cols-3' : PLANS.length === 2 ? 'lg:grid-cols-2' : 'lg:grid-cols-4')}>
          {PLANS.map((p, index) => {
            const PlanIcon = PLAN_ICONS[index % PLAN_ICONS.length];
            return (
            <Reveal key={p.id} delay={index * 0.08} className="h-full">
            <div
              className={cn(
                'relative h-full rounded-2xl border p-5 xl:p-6 flex flex-col transition-all hover:-translate-y-1 hover:shadow-xl',
                p.featured ? 'border-brand-600 ring-2 ring-brand-600 shadow-xl bg-gradient-to-b from-brand-100 to-white' : 'border-slate-200 bg-white'
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-0.5 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <span className={cn('mb-4 flex h-12 w-12 items-center justify-center rounded-xl', p.featured ? 'bg-brand-600 text-white' : 'bg-brand-50 text-brand-600')}>
                <PlanIcon className="h-6 w-6" />
              </span>
              <h2 className="text-lg font-bold text-slate-900">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
              <p key={`${currency}-${interval}`} className="hero-in mt-5">
                <span className="text-3xl xl:text-4xl font-bold text-slate-900">{fmt(yearly ? p.yearly[currency] : p.price[currency])}</span>
                <span className="text-slate-500"> /{yearly ? 'year' : 'month'}</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {yearly ? `${fmt(p.yearly[currency] / 12)}/month, ` : ''}+ {taxText}
              </p>
              <ul className="mt-5 space-y-2 flex-1 border-t border-slate-200 pt-5">
                {COMPARE_ROWS.map((r) => (
                  <li key={r.key} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {p[r.key]}
                  </li>
                ))}
                <li className="flex items-start gap-2 text-sm text-slate-700">
                  <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> All modules for your business type
                </li>
              </ul>
              <a
                href={signupHref}
                className={cn(
                  'mt-6 inline-flex min-h-[44px] items-center justify-center rounded-lg px-5 py-2.5 font-semibold transition-colors',
                  p.featured ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-slate-300 text-slate-800 hover:bg-slate-50'
                )}
              >
                Start free trial
              </a>
              <a href="#compare-plans" className="mt-3 text-center text-sm text-slate-500 hover:text-brand-700 py-1">
                Compare plans
              </a>
            </div>
            </Reveal>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-4 rounded-lg border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-slate-900">Need more than Enterprise?</h3>
            <p className="mt-1 text-sm text-slate-600">
              More users, branches or warehouses, or help moving from your old software. We will build a plan around you.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 justify-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 font-semibold text-slate-800 hover:bg-slate-100"
          >
            Contact us
          </Link>
        </div>
      </Section>

      <Section tone="muted">
        <div id="compare-plans" className="scroll-mt-24" />
        <SectionHeading
          title="Compare plans"
          sub="Modules are the same on every plan. The table shows what changes between plans."
        />
        {/* Phone: pick one plan, list its limits. Tablet and up: full table. */}
        <div className="md:hidden">
          <div className="flex overflow-x-auto gap-1 rounded-lg border border-slate-300 p-1 bg-white mb-4 scrollbar-none" role="tablist" aria-label="Plan">
            {PLANS.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={safeComparePlan === i}
                onClick={() => setComparePlan(i)}
                className={cn(
                  'flex-1 min-w-[5.5rem] min-h-[44px] px-3 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600',
                  safeComparePlan === i ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
          <ul className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-200 text-sm shadow-sm">
            <li className="flex items-center justify-between gap-4 px-4 py-3">
              <span className="text-slate-700">Price</span>
              <span className="text-slate-800 font-semibold shrink-0">
                {fmt(yearly ? PLANS[safeComparePlan]?.yearly[currency] : PLANS[safeComparePlan]?.price[currency])}/{yearly ? 'yr' : 'mo'}
              </span>
            </li>
            {COMPARE_ROWS.map((r) => (
              <li key={r.key} className="flex items-center justify-between gap-4 px-4 py-3">
                <span className="text-slate-700">{r.label}</span>
                <span className="text-slate-800 font-medium text-right">{rowValue(safeComparePlan, r.key)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div
          tabIndex={0}
          role="region"
          aria-label="Plan comparison table"
          className="hidden md:block overflow-x-auto rounded-lg border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-brand-600 shadow-sm"
        >
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-left text-slate-700">
                <th className="sticky left-0 z-20 bg-white px-4 py-4 font-semibold uppercase tracking-wide text-xs text-slate-500 shadow-[1px_0_0_0_#e2e8f0]">
                  Feature
                </th>
                {PLANS.map((p) => (
                  <th key={p.id} className={cn('px-4 py-4 text-center min-w-[120px]', p.featured && 'bg-brand-50')}>
                    <span className="block font-semibold text-slate-900">{p.name}</span>
                    <span className="block font-bold text-brand-700">
                      {fmt(yearly ? p.yearly[currency] : p.price[currency])}
                      <span className="text-xs font-medium text-slate-500">/{yearly ? 'yr' : 'mo'}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map((r) => (
                <tr key={r.key} className="border-t border-slate-200">
                  <td className="sticky left-0 z-10 bg-white px-4 py-3 text-slate-700 font-medium shadow-[1px_0_0_0_#e2e8f0]">
                    {r.label}
                  </td>
                  {PLANS.map((p) => (
                    <td key={p.id} className={cn('px-4 py-3 text-center text-slate-800', p.featured && 'bg-brand-50')}>
                      {p[r.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-slate-900">
          <BadgeCheck className="h-7 w-7 text-brand-600" /> Included on every plan
        </h2>
        <p className="mt-2 text-slate-600">
          The same on all {PLANS.length} plans. Your business type decides which modules you see. Open a group to see the list.
        </p>
        <div className="mt-6 grid items-start gap-3 md:grid-cols-2">
          {MODULES.map((m) => (
            <div key={m.id} className="rounded-lg border border-slate-200 bg-white">
              <button
                onClick={() => setGroup(group === m.id ? null : m.id)}
                aria-expanded={group === m.id}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left font-medium text-slate-900"
              >
                <span className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                    <m.icon className="h-5 w-5" />
                  </span>
                  {m.name}
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">{m.features.length}</span>
                </span>
                <ChevronDown className={cn('h-5 w-5 shrink-0 text-slate-400 transition-transform', group === m.id && 'rotate-180')} />
              </button>
              {group === m.id && (
                <ul className="grid gap-x-6 gap-y-2 border-t border-slate-200 px-4 py-4 sm:grid-cols-2">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading title="Frequently asked questions" />
        <div className="max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
          {PRICING_FAQ.map((f, i) => (
            <div key={f.q}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="w-full flex items-center justify-between gap-4 py-4 text-left font-medium text-slate-900"
              >
                {f.q}
                <ChevronDown className={cn('h-5 w-5 text-slate-400 transition-transform shrink-0', open === i && 'rotate-180')} />
              </button>
              {open === i && <p className="pb-4 text-slate-600 leading-relaxed">{f.a}</p>}
            </div>
          ))}
        </div>
      </Section>

      <CTABand />
    </>
  );
}
