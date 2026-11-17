// PLACEHOLDER PLANS. Names, prices, limits and module sets are NOT final.
// Set PRICING_IS_PLACEHOLDER to false once real plans are decided.
export const PRICING_IS_PLACEHOLDER = true;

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
  price: Record<Currency, number>; // per month
  users: string;
  branches: string;
  featured?: boolean;
  includes: string[];
};

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    blurb: 'One shop, one counter.',
    price: { INR: 999, AED: 49, SAR: 49 },
    users: '3 users',
    branches: '1 branch',
    includes: ['POS & Billing', 'Sales documents', 'Purchase', 'Inventory', 'Tax reports'],
  },
  {
    id: 'standard',
    name: 'Standard',
    blurb: 'Growing business with full accounts.',
    price: { INR: 2499, AED: 119, SAR: 119 },
    users: '10 users',
    branches: '3 branches',
    featured: true,
    includes: ['Everything in Starter', 'Accounting', 'Restaurant & Cafe', 'Batch and expiry', 'All reports'],
  },
  {
    id: 'professional',
    name: 'Professional',
    blurb: 'Multi-branch operations.',
    price: { INR: 4999, AED: 239, SAR: 239 },
    users: '25 users',
    branches: '10 branches',
    includes: ['Everything in Standard', 'Serialized inventory', 'Branch transfers', 'Print template designer', 'Audit reports'],
  },
];

export const COMPARE_ROWS: { label: string; values: [string | boolean, string | boolean, string | boolean] }[] = [
  { label: 'Users', values: ['3', '10', '25'] },
  { label: 'Branches', values: ['1', '3', '10'] },
  { label: 'POS & Billing', values: [true, true, true] },
  { label: 'Sales documents', values: [true, true, true] },
  { label: 'Purchase', values: [true, true, true] },
  { label: 'Inventory', values: [true, true, true] },
  { label: 'Tax reports', values: [true, true, true] },
  { label: 'Accounting', values: [false, true, true] },
  { label: 'Restaurant & Cafe (KOT, KDS)', values: [false, true, true] },
  { label: 'Batch and expiry', values: [false, true, true] },
  { label: 'Serialized inventory', values: [false, false, true] },
  { label: 'Print template designer', values: [false, false, true] },
  { label: 'Audit reports', values: [false, false, true] },
];

export const PRICING_FAQ: { q: string; a: string }[] = [
  {
    q: 'How does the free trial work?',
    a: 'You get 14 days with every module open. No card is needed to start.',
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
    q: 'Are prices inclusive of tax?',
    a: 'No. Prices exclude GST in India and VAT in the GCC. Tax is added on the invoice.',
  },
  {
    q: 'Can I change plans later?',
    a: 'Yes. An upgrade takes effect at once. A downgrade takes effect at the end of the paid period.',
  },
];
