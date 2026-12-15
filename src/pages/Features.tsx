import { useEffect, useRef, useState } from 'react';
import { Boxes, ChartColumn, Check, Landmark, ShoppingCart } from 'lucide-react';
import { CTABand, Container, PageHeader } from '../components/ui/Blocks';
import { Reveal } from '../components/ui/Motion';
import { ProductBar, useProduct } from '../components/ui/ProductBar';
import { QRFeaturesView } from '../components/sections/QRViews';
import { MODULES } from '@/data/modules';
import { cn } from '@/lib/utils';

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

function FeaturesERP() {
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
              <ul className="mt-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                  {m.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
            </section>
          ))}
        </div>
      </Container>

      <CTABand />
    </>
  );
}

export default function Features() {
  const product = useProduct();
  return (
    <>
      <ProductBar product={product} />
      {product === 'qr' ? <QRFeaturesView /> : <FeaturesERP />}
    </>
  );
}
