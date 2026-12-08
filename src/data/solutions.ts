import { Store, ShoppingBasket, UtensilsCrossed, Coffee, Wrench, Shirt, type LucideIcon } from 'lucide-react';

export type Solution = {
  id: string;
  name: string;
  icon: LucideIcon;
  tagline: string;
  description: string;
  points: string[];
  modules: string[]; // ids from MODULES
};

export const SOLUTIONS: Solution[] = [
  {
    id: 'supermarket',
    name: 'Supermarket & Grocery',
    icon: ShoppingBasket,
    tagline: 'Fast counters, tight stock, clean books.',
    description:
      'High item counts and long queues need a quick counter and stock you can trust.',
    points: [
      'Barcode billing with batch-wise prices',
      'Expiry tracking and Item Expiry report',
      'Offers and combos',
      'Shift open and close for every counter',
    ],
    modules: ['pos', 'purchase', 'inventory', 'accounting', 'reports'],
  },
  {
    id: 'hypermarket',
    name: 'Hypermarket & Electronics',
    icon: Store,
    tagline: 'Every serial number accounted for.',
    description:
      'When you sell appliances and devices, each unit has its own history from purchase to after-sales.',
    points: [
      'Serial-numbered inventory units',
      'Serialized transfers between branches',
      'Service cases and replacement returns per unit',
      'Multiple warehouses and stock locations',
      'Everything in the supermarket setup',
    ],
    modules: ['pos', 'inventory', 'purchase', 'accounting', 'reports'],
  },
  {
    id: 'restaurant',
    name: 'Restaurant',
    icon: UtensilsCrossed,
    tagline: 'Table to kitchen to bill, one flow.',
    description:
      'Waiters take orders at the table, kitchens see them at once, and the bill is ready when the guest is.',
    points: [
      'Floors, sections and tables',
      'Waiter ordering screen',
      'KOT by kitchen and Kitchen Display with timers',
      'Dine-in, takeaway, delivery and online orders',
      'Quarter, half and full portions',
    ],
    modules: ['restaurant', 'pos', 'inventory', 'accounting', 'reports'],
  },
  {
    id: 'cafe',
    name: 'Cafe & Quick Service',
    icon: Coffee,
    tagline: 'Short queues, quick tickets.',
    description:
      'Counter-first service with takeaway tokens, kitchen tickets and combos.',
    points: [
      'Quick counter billing',
      'Takeaway and delivery with packaging charges',
      'KOT and Kitchen Display',
      'Combos and offers',
      'Thermal receipts',
    ],
    modules: ['restaurant', 'pos', 'inventory', 'reports'],
  },
  {
    id: 'laundry',
    name: 'Laundry & Dry Cleaning',
    icon: Shirt,
    tagline: 'Every piece tagged, tracked and returned.',
    description:
      'Take the order, tag each piece, mark it ready and hand it over with the payment settled.',
    points: [
      'Walk-in, customer pickup and home delivery orders',
      'Price per piece or per kg, with add-ons',
      'Tags for each piece and token slips',
      'Offers, part payment and balance collection',
      'WhatsApp ready message, sent by your staff',
      'Re-wash, returns and compensation',
    ],
    modules: ['laundry', 'accounting', 'tax', 'reports'],
  },
  {
    id: 'services',
    name: 'Trading & Services',
    icon: Wrench,
    tagline: 'Quote, deliver, invoice, collect.',
    description:
      'For businesses that sell on quotation and credit, with service jobs alongside goods.',
    points: [
      'Quotation, Sales Order, Delivery Note, Proforma',
      'Service Invoice and Service report',
      'Customer and supplier ledgers',
      'Cheques, PDC and bank reconciliation',
      'Credit and Debit Notes',
    ],
    modules: ['sales', 'purchase', 'accounting', 'tax', 'reports'],
  },
];
