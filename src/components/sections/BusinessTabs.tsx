import { useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { SOLUTIONS } from '@/data/solutions';
import { BusinessScene } from '../ui/BusinessScene';
import { Section, SectionHeading, btnPrimary } from '../ui/Blocks';
import { Reveal } from '../ui/Motion';

export function BusinessTabs() {
  const [active, setActive] = useState(0);
  const current = SOLUTIONS[active];

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + SOLUTIONS.length) % SOLUTIONS.length;
    setActive(next);
    document.getElementById(`biz-tab-${SOLUTIONS[next].id}`)?.focus();
  };

  return (
    <Section>
      <SectionHeading
        center
        eyebrow="Solutions"
        title="Set up for your kind of business"
        sub="Choose a business type at signup. PAYNTTAX shows the screens that type needs."
      />

      <div role="tablist" aria-label="Business type" onKeyDown={onKey} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {SOLUTIONS.map((s, i) => (
          <button
            key={s.id}
            id={`biz-tab-${s.id}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls="biz-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              'flex flex-col items-center gap-2 rounded-xl border px-2 py-4 text-sm font-semibold transition-all cursor-pointer last:col-span-2 sm:last:col-span-1',
              i === active
                ? 'border-brand-600 bg-brand-600 text-white shadow-lg -translate-y-0.5'
                : 'border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:bg-brand-50'
            )}
          >
            <s.icon className="h-6 w-6" />
            {s.name}
          </button>
        ))}
      </div>

      <Reveal className="mt-8">
        <div id="biz-panel" role="tabpanel" aria-labelledby={`biz-tab-${current.id}`}>
          {/* Keyed so the scene replays each time another business is picked. */}
          <div key={current.id} className="grid lg:grid-cols-[1.25fr_1fr] gap-8 lg:gap-12 items-center">
            <BusinessScene id={current.id} className="lg:min-h-[26rem] flex flex-col justify-center" />
            <div className="hero-in">
              <h3 className="text-2xl font-bold text-slate-900">{current.tagline}</h3>
              <p className="mt-3 text-slate-600 leading-relaxed">{current.description}</p>
              <ul className="mt-5 space-y-2.5">
                {current.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-slate-700">
                    <Check className="h-5 w-5 shrink-0 mt-0.5 text-brand-600" /> {p}
                  </li>
                ))}
              </ul>
              <Link to={`/solutions#${current.id}`} className={cn(btnPrimary, 'mt-7')}>
                More about {current.name} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
