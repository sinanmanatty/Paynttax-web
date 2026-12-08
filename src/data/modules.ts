import {
  ShoppingCart, FileText, UtensilsCrossed, Truck, Boxes, Landmark, Percent, ChartColumn, Settings2, Shirt,
  type LucideIcon,
} from 'lucide-react';
import { SHOTS } from '@/config/site';

export type Module = {
  id: string;
  name: string;
  icon: LucideIcon;
  summary: string;
  description: string;
  features: string[];
  shot?: { src: string | null; label: string };
};

// Every item below exists in the PAYNTTAX ERP. Do not add features that are not built.
export const MODULES: Module[] = [
  {
    id: 'pos',
    name: 'POS & Billing',
    icon: ShoppingCart,
    summary: 'Fast counter billing with barcode scan, offers and split payment.',
    description:
      'A counter screen built for speed. Scan, bill, take payment and print a thermal receipt without leaving the keyboard.',
    features: [
      'Barcode scanning with batch-wise pricing',
      'Split payment across cash, card and other modes',
      'Offers and combos applied at the counter',
      'Shift open and close per counter',
      'Thermal receipt printing',
      'Browse and search previous invoices from the POS',
      'Sales return against the original invoice',
    ],
    shot: { src: SHOTS.pos, label: 'POS' },
  },
  {
    id: 'sales',
    name: 'Sales Documents',
    icon: FileText,
    summary: 'Quotation to invoice, with every document in between.',
    description:
      'Follow a sale from first quote to final invoice. Each document carries forward so nothing is typed twice.',
    features: [
      'Quotation',
      'Sales Order',
      'Delivery Note',
      'Proforma Invoice',
      'Tax Invoice',
      'Service Invoice',
      'Sales Return and Credit Note',
      'Transaction history per document',
    ],
  },
  {
    id: 'restaurant',
    name: 'Restaurant & Cafe',
    icon: UtensilsCrossed,
    summary: 'KOT, kitchen display, tables and waiter ordering.',
    description:
      'Orders move from table to kitchen to bill in one flow. Switched on for restaurant and cafe businesses.',
    features: [
      'Dine-in, takeaway, delivery and online order types',
      'KOT printing routed by kitchen',
      'Kitchen Display (KDS) with timers, hold and recall, and sound alerts',
      'Waiter screen with table grid',
      'Floor, section, table and kitchen masters',
      'Quarter, half and full portions',
      'Preparation notes on each item',
      'Packaging and delivery charges',
    ],
  },
  {
    id: 'laundry',
    name: 'Laundry & Dry Cleaning',
    icon: Shirt,
    summary: 'Orders, piece tags, delivery and laundry reports.',
    description:
      'From the counter or a home pickup to handover, each order and each piece has a status. Switched on for laundry businesses.',
    features: [
      'Walk-in, customer pickup and home delivery orders',
      'Garment, service, add-on and price list masters',
      'Per piece and per kg pricing',
      'Piece tags and token slips',
      'Ready, full handover and part handover',
      'Offers and coupons',
      'Part payment and balance collection',
      'Re-wash, returns and compensation',
      'WhatsApp ready message, sent by your staff',
      'Laundry dashboard and reports',
    ],
  },
  {
    id: 'purchase',
    name: 'Purchase',
    icon: Truck,
    summary: 'Orders, bills and returns with supplier balances.',
    description:
      'Raise purchase orders, record supplier bills and send back what you return. Stock and supplier ledgers update together.',
    features: [
      'Purchase Order',
      'Purchase bill with batch and expiry capture',
      'Purchase Return linked to the source bill',
      'Debit Note',
      'Supplier ledger and outstanding',
      'Purchase history',
    ],
  },
  {
    id: 'inventory',
    name: 'Inventory',
    icon: Boxes,
    summary: 'Stock by branch, warehouse, batch and serial number.',
    description:
      'Know what you have and where it is. Track by batch and expiry, or by individual serial number.',
    features: [
      'Stock by warehouse and stock location',
      'Batch and expiry tracking',
      'Serial-numbered units with transfers between branches',
      'Stock adjustment with reason types',
      'Quantity transfers',
      'Multiple units of measure per item',
      'Barcode series and barcode label designer',
      'Item bundles and opening stock',
    ],
    shot: { src: SHOTS.stock, label: 'Stock' },
  },
  {
    id: 'accounting',
    name: 'Accounting',
    icon: Landmark,
    summary: 'Double-entry books posted from every transaction.',
    description:
      'Sales, purchases and payments post to the ledgers as they happen. Vouchers cover the rest.',
    features: [
      'Payment and Receipt vouchers',
      'Journal and Contra',
      'Petty Cash',
      'Bank Reconciliation',
      'Cheque deposit and post-dated cheques',
      'Ledgers and account groups',
      'Periodic inventory close',
    ],
  },
  {
    id: 'tax',
    name: 'Tax',
    icon: Percent,
    summary: 'GST and VAT set up once, applied everywhere.',
    description:
      'Define tax rates and tax models once. Every sale and purchase uses them, and the tax reports follow.',
    features: [
      'Tax masters and tax models',
      'GST for India, VAT for the GCC',
      'Input Tax report',
      'Output Tax report',
      'Tax Summary',
    ],
  },
  {
    id: 'reports',
    name: 'Reports',
    icon: ChartColumn,
    summary: 'Financial, sales, stock and audit reports.',
    description:
      'From Profit & Loss to who changed what. Reports read live data, so there is no month-end export.',
    features: [
      'Profit & Loss, Balance Sheet, Trial Balance',
      'Day Book, Cash Book, Bank Book',
      'Ledger report',
      'Sales, Purchase and Return reports',
      'Stock, Opening Stock and Item Expiry reports',
      'Cheque Register and PDC report',
      'Offers and KOT reports',
      'User Activity and Audit reports',
    ],
    shot: { src: SHOTS.reports, label: 'Reports' },
  },
  {
    id: 'admin',
    name: 'Administration',
    icon: Settings2,
    summary: 'Branches, users, permissions, printing and import.',
    description:
      'Set up the company the way it runs. Control who sees what, and how every document prints.',
    features: [
      'Multiple branches and warehouses',
      'Users with role-based permissions',
      'Employees, departments, counters and vehicles',
      'Print template designer: A4, thermal and dot matrix',
      'Data import wizard',
      'Dashboard shortcuts',
      'English, Arabic and Hindi interface',
    ],
  },
];
