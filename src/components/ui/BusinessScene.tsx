import type { CSSProperties, ReactNode } from 'react';
import { Check, ChefHat, Clock, FileText, ScanBarcode, Shirt, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BusinessArt } from './BusinessArt';

/**
 * An animated picture of one business at work: the drawing plus two small screens.
 * Sample data, and only things PAYNTTAX actually does (see data/solutions.ts).
 */

/** Delay for one step of a scene's entry sequence. */
const at = (seconds: number) => ({ '--d': `${seconds}s` }) as CSSProperties;

function Panel({ title, icon: Icon, children }: { title: string; icon: typeof Check; children: ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-3.5 shadow-lg ring-1 ring-black/5">
      <p className="mb-2.5 flex items-center gap-2 text-xs font-bold text-slate-800">
        <span className="h-6 w-6 rounded-md bg-brand-600 text-white flex items-center justify-center">
          <Icon className="h-3.5 w-3.5" />
        </span>
        {title}
      </p>
      {children}
    </div>
  );
}

function Line({ left, right, delay, strong }: { left: string; right?: string; delay: number; strong?: boolean }) {
  return (
    <p
      className={cn('scene-step flex justify-between gap-3 border-t border-slate-100 py-1.5 text-xs', strong ? 'font-bold text-slate-900' : 'text-slate-600')}
      style={at(delay)}
    >
      <span>{left}</span>
      {right && <span className="shrink-0 font-semibold text-slate-800">{right}</span>}
    </p>
  );
}

function Note({ text, delay }: { text: string; delay: number }) {
  return (
    <p className="scene-step flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-lg ring-1 ring-black/5" style={at(delay)}>
      <span className="h-5 w-5 shrink-0 rounded-full bg-emerald-500 text-white flex items-center justify-center">
        <Check className="h-3 w-3" strokeWidth={3} />
      </span>
      {text}
    </p>
  );
}

function Steps({ steps }: { steps: string[] }) {
  return (
    <ol>
      {steps.map((step, i) => (
        <li key={step} className="scene-step flex items-center gap-2.5 py-1.5 text-xs font-medium text-slate-700" style={at(0.3 + i * 0.5)}>
          <span className="h-5 w-5 shrink-0 rounded-full bg-brand-600 text-white text-[10px] font-bold flex items-center justify-center">
            {i + 1}
          </span>
          {step}
        </li>
      ))}
    </ol>
  );
}

const TABLES = ['free', 'busy', 'free', 'ready', 'busy', 'free', 'busy', 'free'];
const TABLE_TONE: Record<string, string> = {
  free: 'bg-slate-100 text-slate-500',
  busy: 'bg-brand-100 text-brand-800',
  ready: 'bg-amber-100 text-amber-800',
};

const SCENES: Record<string, { main: ReactNode; side: ReactNode }> = {
  supermarket: {
    main: (
      <Panel title="Counter bill" icon={ScanBarcode}>
        <div className="scan relative">
          <Line left="Toor Dal 1kg" right="148.00" delay={0.3} />
          <Line left="Fresh Milk 1L" right="62.00" delay={0.8} />
          <Line left="Brown Bread" right="45.00" delay={1.3} />
          <Line left="Total" right="255.00" delay={1.8} strong />
        </div>
      </Panel>
    ),
    side: (
      <>
        <Note text="Offer applied at counter" delay={2.2} />
        <Note text="Expiry tracked by batch" delay={2.6} />
      </>
    ),
  },
  hypermarket: {
    main: (
      <Panel title="One unit, by serial number" icon={ScanBarcode}>
        <Steps steps={['Received on purchase', 'Stored in warehouse', 'Transferred to branch', 'Sold on invoice']} />
      </Panel>
    ),
    side: (
      <>
        <Note text="Serial number on record" delay={2.4} />
        <Note text="Service case linked to unit" delay={2.8} />
      </>
    ),
  },
  restaurant: {
    main: (
      <Panel title="KOT: Table 4" icon={ChefHat}>
        <Line left="Chicken Biryani" right="x 2" delay={0.9} />
        <Line left="Margherita Pizza" right="x 1" delay={1.3} />
        <Line left="Less spicy" delay={1.7} />
        <p className="scene-step mt-1 flex items-center gap-1.5 text-xs font-bold text-amber-600" style={at(2.1)}>
          <Clock className="h-3.5 w-3.5" /> On kitchen display
        </p>
      </Panel>
    ),
    side: (
      <>
        <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-white p-2.5 shadow-lg ring-1 ring-black/5">
          {TABLES.map((state, i) => (
            <span key={i} className={cn('scene-step rounded-md py-2 text-center text-[11px] font-bold', TABLE_TONE[state])} style={at(0.2 + i * 0.08)}>
              {i + 1}
            </span>
          ))}
        </div>
        <Note text="Bill ready at the table" delay={2.5} />
      </>
    ),
  },
  cafe: {
    main: (
      <Panel title="Takeaway order" icon={ChefHat}>
        <p className="scene-step rounded-lg bg-brand-50 py-3 text-center text-2xl font-bold text-brand-700" style={at(0.4)}>
          Token 27
        </p>
        <div className="mt-2">
          <Line left="Burger combo" right="x 1" delay={0.9} />
          <Line left="Orange Juice" right="x 2" delay={1.3} />
          <Line left="Packaging charge added" delay={1.7} />
        </div>
      </Panel>
    ),
    side: (
      <>
        <Note text="Ticket sent to kitchen" delay={2.1} />
        <Note text="Thermal receipt printed" delay={2.6} />
      </>
    ),
  },
  laundry: {
    main: (
      <Panel title="Laundry order" icon={Shirt}>
        <Line left="Shirt: wash and iron" right="x 3" delay={0.3} />
        <Line left="Suit: dry clean" right="x 1" delay={0.7} />
        <Line left="Wash and fold" right="2.5 kg" delay={1.1} />
        <Line left="Home delivery" delay={1.5} />
        <p className="scene-step mt-1 flex items-center gap-1.5 text-xs font-bold text-emerald-600" style={at(1.9)}>
          <Check className="h-3.5 w-3.5" strokeWidth={3} /> Ready for handover
        </p>
      </Panel>
    ),
    side: (
      <>
        <Note text="Tag printed for each piece" delay={2.3} />
        <Note text="Ready message prepared" delay={2.7} />
      </>
    ),
  },
  services: {
    main: (
      <Panel title="Sale, step by step" icon={FileText}>
        <Steps steps={['Quotation', 'Sales Order', 'Delivery Note', 'Tax Invoice']} />
      </Panel>
    ),
    side: (
      <>
        <Note text="Customer ledger updated" delay={2.4} />
        <p className="scene-step flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-slate-800 shadow-lg ring-1 ring-black/5" style={at(2.8)}>
          <Wrench className="h-4 w-4 text-brand-600" /> Service Invoice for jobs
        </p>
      </>
    ),
  },
};

export function BusinessScene({ id, className }: { id: string; className?: string }) {
  const scene = SCENES[id];
  if (!scene) return null;
  return (
    <figure
      className={cn('group relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-100 via-brand-200 to-brand-300 p-4 sm:p-6', className)}
      aria-label="Example screens"
    >
      <div className="grid sm:grid-cols-2 items-center gap-4">
        <div className="space-y-3">
          <BusinessArt id={id} className="scene-art mx-auto w-full max-w-[15rem]" />
          {scene.side}
        </div>
        {scene.main}
      </div>
      <figcaption className="mt-3 text-right text-[11px] font-medium text-brand-900">Sample data</figcaption>
    </figure>
  );
}
