import { Link } from 'react-router-dom';
import { ArrowRight, LayoutDashboard, QrCode } from 'lucide-react';
import { Section } from '../ui/Blocks';

export function ProductChooser() {
  return (
    <Section className="!py-10">
      <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500">What are you looking for?</p>
      <div className="mt-4 grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
        <Link to="/features" className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-brand-400 hover:shadow-md transition-all">
          <span className="h-12 w-12 shrink-0 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center"><LayoutDashboard className="h-6 w-6" /></span>
          <span>
            <span className="block font-semibold text-slate-900">PAYNTTAX ERP</span>
            <span className="block text-sm text-slate-600">Billing, stock and accounts for your business</span>
          </span>
          <ArrowRight className="ml-auto h-4 w-4 text-slate-300 group-hover:text-brand-600" />
        </Link>
        <Link to="/features?product=qr" className="group flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5 hover:border-brand-400 hover:shadow-md transition-all">
          <span className="h-12 w-12 shrink-0 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center"><QrCode className="h-6 w-6" /></span>
          <span>
            <span className="block font-semibold text-slate-900">QR Entry Pass System</span>
            <span className="block text-sm text-slate-600">QR passes and gate scanning for events</span>
          </span>
          <ArrowRight className="ml-auto h-4 w-4 text-slate-300 group-hover:text-brand-600" />
        </Link>
      </div>
    </Section>
  );
}
