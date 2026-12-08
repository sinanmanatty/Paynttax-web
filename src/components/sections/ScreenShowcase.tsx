import { useState, type KeyboardEvent } from 'react';
import { BadgeCheck, BookOpen, Boxes, ChartColumn, LayoutDashboard, Percent, ShoppingCart, Smartphone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SHOTS } from '@/config/site';
import { BrowserFrame, PhoneFrame } from '../ui/DeviceFrames';

const SCREENS = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard, src: SHOTS.dashboard, text: 'Sales, collections, dues and low stock for each branch.' },
  { id: 'pos', name: 'POS', icon: ShoppingCart, src: SHOTS.pos, text: 'Scan or tap items, apply offers and take payment.' },
  { id: 'stock', name: 'Stock', icon: Boxes, src: SHOTS.stock, text: 'Stock by branch, warehouse, batch and serial number.' },
  { id: 'reports', name: 'Reports', icon: ChartColumn, src: SHOTS.reports, text: 'Financial, sales, stock and audit reports on live data.' },
  { id: 'mobile', name: 'Mobile', icon: Smartphone, src: SHOTS.mobile, text: 'Check the business from your phone browser.' },
];

// What one saved bill does: shown arriving one after another around the screen.
const FLOW = [
  { text: 'Bill saved', icon: BadgeCheck, pos: '-left-6 xl:-left-24 top-[14%]' },
  { text: 'Stock reduced', icon: Boxes, pos: '-right-6 xl:-right-24 top-[16%]' },
  { text: 'Posted to ledger', icon: BookOpen, pos: '-left-6 xl:-left-24 top-[52%]' },
  { text: 'In tax report', icon: Percent, pos: '-right-6 xl:-right-24 top-[34%]' },
];

export function ScreenShowcase() {
  const [active, setActive] = useState(0);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SCREENS.length) % SCREENS.length;
    setActive(next);
    document.getElementById(`tab-${SCREENS[next].id}`)?.focus();
  };

  return (
    <section className="bg-white pb-14">
      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 sm:-mt-44">
        <div className="hero-in [animation-delay:400ms] relative">
          <div className="grid">
            {SCREENS.map((s, i) => (
              <div
                key={s.id}
                id={`panel-${s.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${s.id}`}
                className={cn(
                  'col-start-1 row-start-1 min-w-0 transition-all duration-500',
                  i === active ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 translate-y-3'
                )}
              >
                {s.id === 'mobile' ? (
                  <div className="h-full flex items-center justify-center rounded-xl bg-gradient-to-b from-brand-100 to-brand-50 py-4 shadow-2xl">
                    <PhoneFrame src={s.src} label={s.name} className="w-[30%] max-w-[14rem]" />
                  </div>
                ) : (
                  <BrowserFrame src={s.src} label={s.name} />
                )}
              </div>
            ))}
          </div>

          {/* Phone beside the desktop screen, on the first tab only. */}
          <PhoneFrame
            src={SHOTS.mobile}
            label="PAYNTTAX on a phone"
            className={cn(
              'absolute -right-2 lg:-right-10 -bottom-5 w-20 sm:w-32 lg:w-40 transition-all duration-500',
              active === 0 ? 'visible opacity-100' : 'invisible opacity-0 translate-y-4'
            )}
          />

          <div className="hidden lg:block" aria-hidden="true">
            {FLOW.map((f, i) => (
              <div key={f.text} className={cn('chip-in absolute', f.pos)} style={{ animationDelay: `${0.9 + i * 0.45}s` }}>
                <div
                  className="chip-float flex items-center gap-2 rounded-lg bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-800 shadow-xl ring-1 ring-black/5"
                  style={{ animationDelay: `${i * 0.4}s` }}
                >
                  <span className="h-7 w-7 rounded-md bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <f.icon className="h-4 w-4" />
                  </span>
                  {f.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Product screens"
          onKeyDown={onKey}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {SCREENS.map((s, i) => (
            <button
              key={s.id}
              id={`tab-${s.id}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`panel-${s.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer',
                i === active ? 'bg-brand-600 text-white shadow' : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
              )}
            >
              <s.icon className="h-4 w-4" /> {s.name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-slate-600">{SCREENS[active].text}</p>
      </div>
    </section>
  );
}
