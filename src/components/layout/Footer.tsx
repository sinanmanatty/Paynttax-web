import { Link } from 'react-router-dom';
import { LOGIN_URL, SIGNUP_URL, SITE, WHATSAPP_URL } from '@/config/site';
import { MODULES } from '@/data/modules';
import { SOLUTIONS } from '@/data/solutions';

const linkCls = 'inline-block py-1 text-sm text-slate-400 hover:text-white transition-colors break-words';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-8">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-md bg-brand-600 flex items-center justify-center text-white font-bold text-lg">P</span>
              <span className="font-bold text-lg tracking-tight text-white">PAYNTTAX</span>
            </div>
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              Cloud ERP for billing, inventory and accounting. For businesses in India and the GCC.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Product</h3>
            <ul className="mt-3 space-y-1">
              {MODULES.slice(0, 7).map((m) => (
                <li key={m.id}><Link to={`/features#${m.id}`} className={linkCls}>{m.name}</Link></li>
              ))}
              <li><Link to="/features" className={linkCls}>All features</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Solutions</h3>
            <ul className="mt-3 space-y-1">
              {SOLUTIONS.map((s) => (
                <li key={s.id}><Link to={`/solutions#${s.id}`} className={linkCls}>{s.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Company</h3>
            <ul className="mt-3 space-y-1">
              <li><Link to="/about" className={linkCls}>About</Link></li>
              <li><Link to="/pricing" className={linkCls}>Pricing</Link></li>
              <li><Link to="/contact" className={linkCls}>Contact</Link></li>
              <li><a href={LOGIN_URL} className={linkCls}>Login</a></li>
              <li><a href={SIGNUP_URL} className={linkCls}>Start free trial</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Get in touch</h3>
            <ul className="mt-3 space-y-1">
              <li><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className={linkCls}>WhatsApp</a></li>
              <li><a href={`tel:${SITE.phone}`} className={linkCls}>{SITE.phone}</a></li>
              <li><a href={`mailto:${SITE.email}`} className={linkCls}>{SITE.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-navy-800 flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-500">
          <p>© {new Date().getFullYear()} PAYNTTAX. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="inline-block py-1 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="inline-block py-1 hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
