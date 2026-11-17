import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { CTABand, Container, PageHeader } from '../components/ui/Blocks';
import { SOLUTIONS } from '@/data/solutions';
import { MODULES } from '@/data/modules';

export default function Solutions() {
  return (
    <>
      <PageHeader
        eyebrow="Solutions"
        title="The same ERP, set up for how you trade."
        sub="Pick your business type. PAYNTTAX turns on the screens it needs and hides the rest."
      />

      <div className="bg-white">
        <Container className="py-14 space-y-6">
          {SOLUTIONS.map((s) => (
            <article
              key={s.id}
              id={s.id}
              className="scroll-mt-24 rounded-lg border border-slate-200 p-6 lg:p-8 grid lg:grid-cols-3 gap-8"
            >
              <div>
                <span className="h-12 w-12 rounded-md bg-brand-50 text-brand-600 flex items-center justify-center">
                  <s.icon className="h-6 w-6" />
                </span>
                <h2 className="mt-4 text-xl font-bold text-slate-900">{s.name}</h2>
                <p className="mt-1 font-medium text-brand-700">{s.tagline}</p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{s.description}</p>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500">What you get</h3>
                <ul className="mt-3 space-y-2.5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-xs font-bold tracking-widest uppercase text-slate-500">Modules used</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.modules.map((id) => {
                    const m = MODULES.find((x) => x.id === id);
                    if (!m) return null;
                    return (
                      <Link
                        key={id}
                        to={`/features#${id}`}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-400 hover:text-brand-700 transition-colors"
                      >
                        <m.icon className="h-4 w-4" /> {m.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            </article>
          ))}
        </Container>
      </div>

      <CTABand />
    </>
  );
}
