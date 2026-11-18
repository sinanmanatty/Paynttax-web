import { useState } from 'react';
import { Check, Minus, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CTABand, PageHeader, Section, SectionHeading } from '../components/ui/Blocks';
import { COMPARE_ROWS, CURRENCIES, PRICING_FAQ, PRICING_IS_PLACEHOLDER, type Currency } from '@/data/plans';
import { signupUrlFor } from '@/config/site';
import { COUNTRY_FOR_CURRENCY, useLivePlans } from '@/lib/livePlans';

export default function Pricing() {
  const [currency, setCurrency] = useState<Currency>('INR');
  const [open, setOpen] = useState<number | null>(0);
  const [comparePlan, setComparePlan] = useState(0);
  const cur = CURRENCIES.find((c) => c.code === currency)!;
  const { plans: PLANS, taxFor, trialDays, live } = useLivePlans();
  const tax = taxFor(currency, cur.tax);
  const taxText = tax.rate === null ? tax.label : `${tax.label} ${tax.rate}%`;
  const signupHref = signupUrlFor(COUNTRY_FOR_CURRENCY[currency]);
  const fmt = (n: number) =>
    Number.isFinite(n) ? `${cur.symbol}${n.toLocaleString(currency === 'INR' ? 'en-IN' : 'en-US')}` : 'Contact us';
  // Users / Branches rows follow the live plan limits; feature rows stay as written.
  const compareRows = COMPARE_ROWS.map((r) =>
    r.label === 'Users'
      ? { ...r, values: PLANS.map((p) => p.users.split(' ')[0]) }
      : r.label === 'Branches'
        ? { ...r, values: PLANS.map((p) => p.branches.split(' ')[0]) }
        : r,
  );

  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Start free. Pay when it runs your business."
        sub={`${trialDays}-day trial with every module. No card needed.`}
      />

      <Section>
        {/* Live prices come from the ERP; the warning is only for the offline fallback. */}
        {PRICING_IS_PLACEHOLDER && !live && (
          <div className="mb-8 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Sample pricing. Final plans and prices will be announced before launch.
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-3 sm:gap-4 mb-8">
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
          <p className="text-sm text-slate-500">Prices per month, exclusive of {taxText}.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-4 lg:gap-5">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className={cn(
                'relative rounded-lg border bg-white p-5 lg:p-6 flex flex-col',
                p.featured ? 'border-brand-600 ring-1 ring-brand-600' : 'border-slate-200'
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand-600 px-3 py-0.5 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h2 className="text-lg font-bold text-slate-900">{p.name}</h2>
              <p className="mt-1 text-sm text-slate-600">{p.blurb}</p>
              <p className="mt-5">
                <span className="text-3xl lg:text-4xl font-bold text-slate-900">{fmt(p.price[currency])}</span>
                <span className="text-slate-500"> /month</span>
              </p>
              <p className="mt-1 text-xs text-slate-500">+ {taxText}</p>
              <p className="mt-4 text-sm font-medium text-slate-800">
                {p.users} · {p.branches}
              </p>
              <ul className="mt-4 space-y-2 flex-1">
                {p.includes.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
              <a
                href={signupHref}
                className={cn(
                  'mt-6 inline-flex justify-center rounded-lg px-5 py-2.5 font-semibold transition-colors',
                  p.featured ? 'bg-brand-600 text-white hover:bg-brand-700' : 'border border-slate-300 text-slate-800 hover:bg-slate-50'
                )}
              >
                Start free trial
              </a>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <SectionHeading title="Compare plans" />
        {/* Phone: pick one plan, list its features. Tablet and up: full table. */}
        <div className="md:hidden">
          <div className="flex rounded-lg border border-slate-300 p-1 bg-white mb-4" role="tablist" aria-label="Plan">
            {PLANS.map((p, i) => (
              <button
                key={p.id}
                role="tab"
                aria-selected={comparePlan === i}
                onClick={() => setComparePlan(i)}
                className={cn(
                  'flex-1 min-h-10 px-2 py-1.5 rounded-md text-sm font-medium transition-colors truncate',
                  comparePlan === i ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-slate-100'
                )}
              >
                {p.name}
              </button>
            ))}
          </div>
          <ul className="rounded-lg border border-slate-200 bg-white divide-y divide-slate-200 text-sm">
            {compareRows.map((r) => {
              const v = r.values[comparePlan];
              return (
                <li key={r.label} className="flex items-center justify-between gap-4 px-4 py-3">
                  <span className="text-slate-700">{r.label}</span>
                  <span className="text-slate-800 font-medium shrink-0">
                    {v === true ? (
                      <Check className="h-4 w-4 text-brand-600" aria-label="Included" />
                    ) : v === false ? (
                      <Minus className="h-4 w-4 text-slate-300" aria-label="Not included" />
                    ) : (
                      v
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="hidden md:block overflow-x-auto rounded-lg border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-100 text-left text-slate-700">
                <th className="px-4 py-3 font-semibold">Feature</th>
                {PLANS.map((p) => (
                  <th key={p.id} className="px-4 py-3 font-semibold text-center">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((r) => (
                <tr key={r.label} className="border-t border-slate-200">
                  <td className="px-4 py-2.5 text-slate-700">{r.label}</td>
                  {r.values.map((v, i) => (
                    <td key={i} className="px-4 py-2.5 text-center text-slate-800">
                      {v === true ? (
                        <Check className="h-4 w-4 text-brand-600 inline" aria-label="Included" />
                      ) : v === false ? (
                        <Minus className="h-4 w-4 text-slate-300 inline" aria-label="Not included" />
                      ) : (
                        v
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section>
        <SectionHeading title="Questions about billing" />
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
