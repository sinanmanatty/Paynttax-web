import { Link } from 'react-router-dom';
import { Check, Shirt, ShoppingBasket, Store, UtensilsCrossed } from 'lucide-react';
import { CTABand, Container, PageHeader } from '../components/ui/Blocks';
import { BusinessScene } from '../components/ui/BusinessScene';
import { Reveal } from '../components/ui/Motion';
import { ProductBar, useProduct } from '../components/ui/ProductBar';
import { QRSolutionsView } from '../components/sections/QRViews';
import { SOLUTIONS } from '@/data/solutions';
import { MODULES } from '@/data/modules';
import { cn } from '@/lib/utils';

function ServicesERP() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        icons={[ShoppingBasket, UtensilsCrossed, Shirt, Store]}
        title="The same ERP, set up for how you trade."
        sub="Pick your business type. PAYNTTAX turns on the screens it needs and hides the rest."
      />

      <nav aria-label="Business types" className="border-b border-slate-200 bg-white">
        <Container className="py-4 flex flex-wrap justify-center gap-2">
          {SOLUTIONS.map((s) => (
            <Link
              key={s.id}
              to={`/services#${s.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700 transition-colors"
            >
              <s.icon className="h-4 w-4" /> {s.name}
            </Link>
          ))}
        </Container>
      </nav>

      {SOLUTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className={cn('scroll-mt-20 py-14 lg:py-20 overflow-hidden', i % 2 ? 'bg-slate-50' : 'bg-white')}>
          <Container className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <Reveal x={i % 2 ? 32 : -32} y={0} className={i % 2 ? 'lg:order-2' : ''}>
              <BusinessScene id={s.id} />
            </Reveal>
            <Reveal delay={0.1}>
              <span className="h-12 w-12 rounded-xl bg-brand-600 text-white flex items-center justify-center">
                <s.icon className="h-6 w-6" />
              </span>
              <h2 className="mt-4 text-2xl sm:text-3xl font-bold text-slate-900">{s.name}</h2>
              <p className="mt-1 text-lg font-medium text-brand-700">{s.tagline}</p>
              <p className="mt-3 text-slate-600 leading-relaxed">{s.description}</p>
              <ul className="mt-5 space-y-2.5">
                {s.points.map((p) => (
                  <li key={p} className="flex items-start gap-2 text-slate-700">
                    <Check className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" /> {p}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 text-sm font-semibold text-slate-500">Modules used</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {s.modules.map((id) => {
                  const m = MODULES.find((x) => x.id === id);
                  if (!m) return null;
                  return (
                    <Link
                      key={id}
                      to={`/features#${id}`}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-brand-400 hover:text-brand-700 transition-colors"
                    >
                      <m.icon className="h-4 w-4" /> {m.name}
                    </Link>
                  );
                })}
              </div>
            </Reveal>
          </Container>
        </section>
      ))}

      <CTABand />
    </>
  );
}

export default function Solutions() {
  const product = useProduct();
  return (
    <>
      <ProductBar product={product} />
      {product === 'qr' ? <QRSolutionsView /> : <ServicesERP />}
    </>
  );
}
