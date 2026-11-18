import { useEffect, useState } from 'react';
import { API_URL } from '@/config/site';
import { PLANS, YEARLY_MONTHS, type Currency, type Plan } from '@/data/plans';

/** Signup country (as the ERP sign-up form names it) for each website currency. */
export const COUNTRY_FOR_CURRENCY: Record<Currency, string> = {
  INR: 'India',
  AED: 'United Arab Emirates',
  SAR: 'Saudi Arabia',
};

type ApiPlan = {
  code: string;
  name: string;
  description: string | null;
  max_users: number;
  max_branches: number;
  /** null = unlimited */
  max_warehouses?: number | null;
  prices: { currency: string; billing_interval: 'monthly' | 'yearly'; amount: number }[];
};

type ApiPayload = {
  plans: ApiPlan[];
  taxes: Partial<Record<Currency, { label: string; rate: number }>>;
  trial_days: number;
};

export type Tax = { label: string; rate: number | null };

export type LivePlans = {
  plans: Plan[];
  taxFor: (currency: Currency, fallbackLabel: string) => Tax;
  trialDays: number;
  /** true when the numbers came from the ERP, false when showing the built-in list. */
  live: boolean;
};

const users = (n: number) => `${n} user${n === 1 ? '' : 's'}`;
const branches = (n: number) => `${n} branch${n === 1 ? '' : 'es'}`;
const warehouses = (n: number | null | undefined) =>
  n === null ? 'Unlimited warehouses' : n === undefined ? '' : `${n} warehouse${n === 1 ? '' : 's'}`;

function merge(api: ApiPlan[]): Plan[] {
  return api.map((p) => {
    // Marketing copy (blurb, feature list, "most popular") stays on the site,
    // matched by plan code; names, limits and prices come from the ERP.
    const copy = PLANS.find((s) => s.id === p.code);
    const priceOf = (currency: Currency, interval: 'monthly' | 'yearly') =>
      p.prices.find((x) => x.currency === currency && x.billing_interval === interval)?.amount;
    const monthly = (currency: Currency) => priceOf(currency, 'monthly') ?? NaN;
    // Yearly list price from the ERP; ten months of the monthly price if none is set.
    const yearly = (currency: Currency) => priceOf(currency, 'yearly') ?? monthly(currency) * YEARLY_MONTHS;
    return {
      id: p.code,
      name: p.name,
      blurb: p.description || copy?.blurb || '',
      price: { INR: monthly('INR'), AED: monthly('AED'), SAR: monthly('SAR') },
      yearly: { INR: yearly('INR'), AED: yearly('AED'), SAR: yearly('SAR') },
      users: users(p.max_users),
      branches: branches(p.max_branches),
      warehouses: warehouses(p.max_warehouses) || copy?.warehouses || '',
      support: copy?.support ?? 'Email support',
      featured: copy?.featured,
    };
  });
}

let cache: ApiPayload | null = null;

/** Plans and tax from the ERP (GET /public/plans); built-in list if it is unreachable. */
export function useLivePlans(): LivePlans {
  const [data, setData] = useState<ApiPayload | null>(cache);

  useEffect(() => {
    if (cache) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 6000);
    fetch(`${API_URL}/public/plans`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((body: { data: ApiPayload }) => {
        if (body?.data?.plans?.length) {
          cache = body.data;
          setData(body.data);
        }
      })
      .catch(() => undefined) // keep the built-in list
      .finally(() => window.clearTimeout(timer));
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, []);

  return {
    plans: data ? merge(data.plans) : PLANS,
    taxFor: (currency, fallbackLabel) => {
      const tax = data?.taxes?.[currency];
      return tax ? { label: tax.label, rate: tax.rate } : { label: fallbackLabel, rate: null };
    },
    trialDays: data?.trial_days ?? 14,
    live: data !== null,
  };
}
