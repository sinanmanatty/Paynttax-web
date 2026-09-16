export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 py-12 md:py-16 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          
          {/* Brand & Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-xl">
                P
              </div>
              <span className="font-bold text-xl tracking-tight text-white">
                PayntTax<span className="text-brand-600">ERP</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              A connected ERP platform for smarter business management. From everyday transactions to business insights, manage more with less manual work.
            </p>
            
            {/* Social Links Placeholder */}
            <div className="flex items-center space-x-4">
              <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">
                LinkedIn
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">
                Twitter
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">
                Facebook
              </a>
              <a href="#" className="text-slate-500 hover:text-white transition-colors text-sm font-medium">
                Instagram
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#features" className="text-sm hover:text-white transition-colors">Features</a></li>
              <li><a href="#modules" className="text-sm hover:text-white transition-colors">Modules</a></li>
              <li><a href="#benefits" className="text-sm hover:text-white transition-colors">Benefits</a></li>
              <li><a href="#reports" className="text-sm hover:text-white transition-colors">Reporting</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#industries" className="text-sm hover:text-white transition-colors">Industries</a></li>
              <li><a href="#faq" className="text-sm hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-sm hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Information Placeholder */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="text-sm text-slate-400">
                123 Business Avenue, Suite 100<br />
                New York, NY 10001
              </li>
              <li className="text-sm">
                <a href="mailto:hello@paynttax.com" className="hover:text-white transition-colors">
                  hello@paynttax.com
                </a>
              </li>
              <li className="text-sm">
                <a href="tel:+18005550199" className="hover:text-white transition-colors">
                  +1 (800) 555-0199
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-navy-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-slate-500 text-center md:text-left">
            &copy; 2026 PayntTax ERP. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
