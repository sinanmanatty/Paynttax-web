import { useEffect, useRef, useState } from 'react';
import {
  BookOpen, Boxes, Building2, ChartColumn, Check, ClipboardList, FileCheck, FileText, KeyRound,
  Landmark, Percent, Printer, Receipt, ShoppingCart, Truck, Users,
} from 'lucide-react';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { CTABand, Container, PageHeader } from '../components/ui/Blocks';
import { BusinessScene } from '../components/ui/BusinessScene';
import { FlowVisual, type FlowStep } from '../components/ui/FlowVisual';
import { Reveal } from '../components/ui/Motion';
import { MODULES, type Module } from '@/data/modules';
import { cn } from '@/lib/utils';

// Modules without a screenshot get a picture of how their documents move.
const FLOWS: Record<string, FlowStep[]> = {
  sales: [
    { text: 'Quotation', icon: FileText },
    { text: 'Sales Order', icon: ClipboardList },
    { text: 'Delivery Note', icon: Truck },
    { text: 'Tax Invoice', icon: FileCheck },
  ],
  purchase: [
    { text: 'Purchase Order', icon: ClipboardList },
    { text: 'Purchase bill', icon: Receipt },
    { text: 'Stock added', icon: Boxes },
    { text: 'Supplier ledger updated', icon: BookOpen },
  ],
  accounting: [
    { text: 'Sale, purchase or voucher', icon: Receipt },
    { text: 'Posted to ledgers', icon: BookOpen },
    { text: 'Trial Balance', icon: Landmark },
    { text: 'Profit & Loss, Balance Sheet', icon: ChartColumn },
  ],
  tax: [
    { text: 'Set tax model once', icon: Percent },
    { text: 'Applied on every bill', icon: Receipt },
    { text: 'Input and Output Tax reports', icon: FileText },
    { text: 'Tax Summary', icon: ChartColumn },
  ],
  admin: [
    { text: 'Branches and warehouses', icon: Building2 },
    { text: 'Users', icon: Users },
    { text: 'Permissions per role', icon: KeyRound },
    { text: 'Print templates', icon: Printer },
  ],
};

// Modules shown as an example business screen.
const SCENE_FOR: Record<string, string> = { restaurant: 'restaurant', laundry: 'laundry' };

function Visual({ m }: { m: Module }) {
  if (m.shot) {
    return (
      <Reveal>
        <BrowserFrame src={m.shot.src} label={m.shot.label} className="shadow-lg" />
      </Reveal>
    );
  }
  if (SCENE_FOR[m.id]) {
    return (
      <Reveal>
        <BusinessScene id={SCENE_FOR[m.id]} />
      </Reveal>
    );
  }
  return FLOWS[m.id] ? <FlowVisual steps={FLOWS[m.id]} label={`${m.name} flow`} /> : null;
}

/** Id of the module currently in the reading area, for the side menu. */
function useActiveModule() {
  const [active, setActive] = useState(MODULES[0].id);
  useEffect(() => {
    // The last section whose top has passed 40% of the screen. Works after jumps as well as scrolling.
    const update = () => {
      let current = MODULES[0].id;
      for (const m of MODULES) {
        const el = document.getElementById(m.id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = m.id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    const frame = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return active;
}

export default function Features() {
  const active = useActiveModule();
  const bar = useRef<HTMLElement>(null);

  // Keep the highlighted item visible in the sideways-scrolling bar on small screens.
  useEffect(() => {
    const link = bar.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    const row = link?.parentElement;
    if (link && row) row.scrollTo({ left: link.offsetLeft - row.offsetLeft - 16, behavior: 'smooth' });
  }, [active]);

  return (
    <>
      <PageHeader
        eyebrow="Features"
        title={`${MODULES.length} modules. One set of books.`}
        sub="Every feature listed here is in the product today. Your business type decides which modules you see."
        icons={[ShoppingCart, Boxes, Landmark, ChartColumn]}
      />

      <nav ref={bar} aria-label="Modules" className="lg:hidden sticky top-16 z-30 bg-white border-b border-slate-200">
        <Container className="flex gap-1 overflow-x-auto py-2 text-sm">
          {MODULES.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className={cn(
                'inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-2 font-medium transition-colors',
                active === m.id ? 'bg-brand-600 text-white' : 'text-slate-600 hover:bg-brand-50'
              )}
            >
              <m.icon className="h-4 w-4" /> {m.name}
            </a>
          ))}
        </Container>
      </nav>

      <Container className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10">
        <nav aria-label="Modules" className="hidden lg:block py-12">
          <ul className="sticky top-24 space-y-1">
            {MODULES.map((m) => (
              <li key={m.id}>
                <a
                  href={`#${m.id}`}
                  aria-current={active === m.id ? 'true' : undefined}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors',
                    active === m.id ? 'bg-brand-600 text-white shadow' : 'text-slate-600 hover:bg-brand-50 hover:text-brand-700'
                  )}
                >
                  <m.icon className="h-4 w-4 shrink-0" /> {m.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 divide-y divide-slate-200">
          {MODULES.map((m) => (
            <section key={m.id} id={m.id} className="scroll-mt-32 lg:scroll-mt-20 py-12 lg:py-16">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="h-12 w-12 shrink-0 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                    <m.icon className="h-6 w-6" />
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">{m.name}</h2>
                </div>
                <p className="mt-4 text-slate-600 leading-relaxed max-w-2xl">{m.description}</p>
              </Reveal>
              <div className="mt-7 grid gap-8 xl:grid-cols-[1fr_1.35fr] items-start">
                <ul className="space-y-2.5">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="min-w-0">
                  <Visual m={m} />
                </div>
              </div>
            </section>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  );
}
