import { Check } from 'lucide-react';
import { BrowserFrame } from '../components/ui/DeviceFrames';
import { CTABand, Container, PageHeader } from '../components/ui/Blocks';
import { MODULES } from '@/data/modules';

export default function Features() {
  return (
    <>
      <PageHeader
        eyebrow="Features"
        title="Nine modules. One set of books."
        sub="Every feature listed here is in the product today."
      />

      <div className="sticky top-16 z-30 bg-white border-b border-slate-200">
        <Container className="flex gap-1 overflow-x-auto py-2 text-sm">
          {MODULES.map((m) => (
            <a
              key={m.id}
              href={`#${m.id}`}
              className="whitespace-nowrap px-3 py-1.5 rounded-md font-medium text-slate-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
            >
              {m.name}
            </a>
          ))}
        </Container>
      </div>

      {MODULES.map((m, i) => (
        <section key={m.id} id={m.id} className={`scroll-mt-32 py-14 lg:py-16 ${i % 2 ? 'bg-slate-50' : 'bg-white'}`}>
          <Container className={m.shot ? 'grid lg:grid-cols-2 gap-10 items-center' : ''}>
            <div className={m.shot && i % 2 ? 'lg:order-2' : ''}>
              <div className="flex items-center gap-3">
                <span className="h-11 w-11 rounded-md bg-brand-600 text-white flex items-center justify-center">
                  <m.icon className="h-5 w-5" />
                </span>
                <h2 className="text-2xl font-bold text-slate-900">{m.name}</h2>
              </div>
              <p className="mt-4 text-slate-600 leading-relaxed max-w-2xl">{m.description}</p>
              <ul className={`mt-6 grid gap-x-8 gap-y-2.5 ${m.shot ? 'sm:grid-cols-1' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
                {m.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                    <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {f}
                  </li>
                ))}
              </ul>
            </div>
            {m.shot && <BrowserFrame src={m.shot.src} label={m.shot.label} className="shadow-lg" />}
          </Container>
        </section>
      ))}

      <CTABand />
    </>
  );
}
