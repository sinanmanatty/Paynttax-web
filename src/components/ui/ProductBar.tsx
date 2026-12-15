import { Link, useSearchParams } from 'react-router-dom';
import { LayoutDashboard, QrCode } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Product = 'erp' | 'qr';

export function useProduct(): Product {
  const [sp] = useSearchParams();
  return sp.get('product') === 'qr' ? 'qr' : 'erp';
}

const TABS: { id: Product; name: string; icon: typeof QrCode; query: string }[] = [
  { id: 'erp', name: 'PAYNTTAX ERP', icon: LayoutDashboard, query: '' },
  { id: 'qr', name: 'QR Entry Pass System', icon: QrCode, query: '?product=qr' },
];

/** Product tabs shown on pages that cover both products. */
export function ProductBar({ product }: { product: Product }) {
  return (
    <div className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center gap-2">
        {TABS.map((t) => (
          <Link
            key={t.id}
            to={{ search: t.query }}
            replace
            aria-current={product === t.id ? 'page' : undefined}
            className={cn(
              'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors',
              product === t.id ? 'bg-brand-600 text-white shadow' : 'border border-slate-200 text-slate-700 hover:border-brand-400 hover:text-brand-700'
            )}
          >
            <t.icon className="h-4 w-4" /> {t.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
