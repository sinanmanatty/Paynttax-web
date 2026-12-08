import { useState } from 'react';
import {
  Barcode, Coffee, Croissant, Languages, Pause, Play, Receipt, Shirt, ShoppingBasket, Smartphone,
  Store, Truck, UtensilsCrossed, Wrench,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const ITEMS = [
  { text: 'Supermarkets', icon: ShoppingBasket },
  { text: 'Grocery stores', icon: Store },
  { text: 'Electronics', icon: Smartphone },
  { text: 'Restaurants', icon: UtensilsCrossed },
  { text: 'Cafes', icon: Coffee },
  { text: 'Quick service', icon: Croissant },
  { text: 'Laundry & dry cleaning', icon: Shirt },
  { text: 'Trading', icon: Truck },
  { text: 'Services', icon: Wrench },
  { text: 'GST and VAT ready', icon: Receipt },
  { text: 'Barcode billing', icon: Barcode },
  { text: 'English, Arabic, Hindi', icon: Languages },
];

const TONES = ['bg-brand-600', 'bg-emerald-600', 'bg-amber-500', 'bg-rose-500', 'bg-violet-600'];

function Row({ copy }: { copy?: boolean }) {
  return (
    <ul className={cn('flex shrink-0 items-stretch gap-4 pr-4 py-2', copy && 'strip-copy')} aria-hidden={copy || undefined}>
      {ITEMS.map((it, i) => (
        <li
          key={it.text}
          className="flex w-36 sm:w-44 flex-col items-center gap-3 rounded-2xl bg-white px-3 py-5 text-center shadow-md ring-1 ring-brand-100 transition-transform hover:-translate-y-1"
        >
          <span className={cn('h-14 w-14 rounded-2xl text-white flex items-center justify-center', TONES[i % TONES.length])}>
            <it.icon className="h-7 w-7" />
          </span>
          <span className="text-sm font-bold text-slate-800">{it.text}</span>
        </li>
      ))}
    </ul>
  );
}

export function BusinessStrip() {
  const [paused, setPaused] = useState(false);
  return (
    <section className="bg-white px-2 sm:px-4 pb-4" aria-labelledby="strip-heading">
      <div className="rounded-[2rem] bg-gradient-to-b from-brand-50 to-brand-100 py-10 sm:py-12">
        <h2 id="strip-heading" className="px-4 text-center text-2xl sm:text-4xl font-bold text-slate-900 text-balance">
          One ERP for <span className="text-brand-600">every kind of business</span>
        </h2>
        <div className="strip mt-7 overflow-hidden">
          <div className={cn('strip-track flex w-max', paused && 'is-paused')}>
            <Row />
            <Row copy />
          </div>
        </div>
        <div className="strip-toggle mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-brand-700 cursor-pointer"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
            {paused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>
    </section>
  );
}
