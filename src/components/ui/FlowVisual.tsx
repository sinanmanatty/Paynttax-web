import type { CSSProperties } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Reveal } from './Motion';

export type FlowStep = { text: string; icon: LucideIcon };

/** A short chain of steps that appear one after another when scrolled into view. */
export function FlowVisual({ steps, label, className }: { steps: FlowStep[]; label: string; className?: string }) {
  return (
    <Reveal>
      <div className={cn('rounded-3xl bg-gradient-to-br from-brand-100 via-brand-200 to-brand-300 p-5 sm:p-8', className)}>
        <ol aria-label={label} className="mx-auto max-w-sm">
          {steps.map((s, i) => (
            <li key={s.text} className="scene-step" style={{ '--d': `${0.2 + i * 0.4}s` } as CSSProperties}>
              {i > 0 && <span className="mx-auto block h-4 w-0.5 bg-brand-600" aria-hidden="true" />}
              <span
                className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-slate-800 shadow-lg"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-600 text-white">
                  <s.icon className="h-5 w-5" />
                </span>
                {s.text}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}
