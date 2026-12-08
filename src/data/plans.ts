// Plan names, limits and prices are the ones sold in the ERP. They are loaded live from the ERP
// (GET /public/plans); this list is the offline fallback and holds the marketing copy.
// Every module is included on every plan. Plans differ only by how much you can run:
// users, branches and warehouses (the limits the ERP enforces), plus the support level.
export const PRICING_IS_PLACEHOLDER = false;

/** Yearly price = this many months of the monthly price (about 17% saved). */
export const YEARLY_MONTHS = 10;
export const YEARLY_SAVING_PCT = Math.round((1 - YEARLY_MONTHS / 12) * 100);

export type Currency = 'INR' | 'AED' | 'SAR';

export const CURRENCIES: { code: Currency; label: string; symbol: string; tax: string }[] = [
  { code: 'INR', label: 'India', symbol: '₹', tax: 'GST' },
  { code: 'AED', label: 'UAE', symbol: 'AED ', tax: 'VAT' },
  { code: 'SAR', label: 'Saudi Arabia', symbol: 'SAR ', tax: 'VAT' },
];

export type Plan = {
  id: string;
  name: string;
  blurb: string;
  /** List price per month, and per year when paid yearly. */
  price: Record<Currency, number>;
  yearly: Record<Currency, number>;
  users: string;
  branches: string;
  warehouses: string;
  support: string;
  featured?: boolean;
};

const monthly = (inr: number, aed: number, sar: number): Pick<Plan, 'price' | 'yearly'> => ({
  price: { INR: inr, AED: aed, SAR: sar },
  yearly: { INR: inr * YEARLY_MONTHS, AED: aed * YEARLY_MONTHS, SAR: sar * YEARLY_MONTHS },
});

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    blurb: 'One shop, one counter.',
    ...monthly(999, 49, 49),
    users: '3 users',
    branches: '1 branch',
    warehouses: '1 warehouse',
    support: 'Email support',
  },
  {
    id: 'standard',
    name: 'Business',
    blurb: 'A growing business with a few outlets.',
    ...monthly(2499, 119, 119),
    users: '10 users',
    branches: '3 branches',
    warehouses: '3 warehouses',
    support: 'Email and WhatsApp support',
    featured: true,
  },
  {
    id: 'professional',
    name: 'Pro',
    blurb: 'Multi-branch operations.',
    ...monthly(4999, 239, 239),
    users: '25 users',
    branches: '10 branches',
    warehouses: '10 warehouses',
    support: 'Priority support',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    blurb: 'Large groups and chains.',
    ...monthly(9999, 479, 479),
    users: '60 users',
    branches: '25 branches',
    warehouses: 'Unlimited warehouses',
    support: 'Priority support and onboarding',
  },
];

/** Rows that change between plans, in the order shown. Values follow PLANS. */
export const COMPARE_ROWS: { label: string; key: 'users' | 'branches' | 'warehouses' | 'support' }[] = [
  { label: 'Users', key: 'users' },
  { label: 'Branches', key: 'branches' },
  { label: 'Warehouses', key: 'warehouses' },
  { label: 'Support', key: 'support' },
];

export const PRICING_FAQ: { q: string; a: string }[] = [
  {
    q: 'Is there a free trial?',
    a: 'Yes. You get 14 days with every module for your business type open, and no card needed. The trial is sized for testing: 1 branch and 1 warehouse, and users only for restaurant and cafe businesses.',
  },
  {
    q: 'What is the difference between the plans?',
    a: 'Every plan includes every module for your business type. Plans differ by the number of users, branches and warehouses, and by the level of support.',
  },
  {
    q: 'What happens when the trial ends?',
    a: 'Your account becomes read-only. You can still view, print and export your data. Choose a plan to continue working.',
  },
  {
    q: 'Do I keep my trial data when I pay?',
    a: 'Yes. Items, ledgers and transactions entered during the trial stay in your account.',
  },
  {
    q: 'Monthly or yearly?',
    a: 'Both are available. Paying yearly costs 10 months instead of 12, so you save about 17%.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Yes. You can move to a higher plan at any time. Ask us and we will switch your account.',
  },
  {
    q: 'Are prices inclusive of tax?',
    a: 'No. Prices exclude GST in India and VAT in the UAE and Saudi Arabia. Tax is added on the invoice.',
  },
  {
    q: 'How do I pay?',
    a: 'Send a plan request from the app. Our team confirms the amount with tax and records your payment, and your plan starts from that day.',
  },
];
