import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LOGIN_URL, SIGNUP_URL } from '@/config/site';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'About', href: '/about' },
    { name: 'Features', href: '/features' },
    { name: 'Solutions', href: '/solutions' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Contact', href: '/contact' },
  ];

  // The phone menu also lists Home, and the closed header names the current page.
  const mobileLinks = [{ name: 'Home', href: '/' }, ...navLinks];
  const currentPage = mobileLinks.find((link) => link.href === pathname.replace(/(.)\/$/, '$1'))?.name;

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 h-16 flex items-center bg-white border-b border-slate-200"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold text-xl group-hover:bg-brand-700 transition-colors">
                P
              </div>
              <span className="font-bold text-xl tracking-tight text-navy-900">
                PAYNTTAX
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  cn(
                    'text-sm font-medium transition-colors',
                    isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={LOGIN_URL}
              className="text-sm font-medium text-slate-600 hover:text-navy-900 transition-colors"
            >
              Login
            </a>
            <a
              href={SIGNUP_URL}
              className="inline-flex items-center justify-center whitespace-nowrap px-5 py-2.5 border border-transparent text-sm font-medium rounded-full text-white bg-brand-600 hover:bg-brand-700 shadow-sm hover:shadow-md transition-all"
            >
              Start free trial
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 lg:hidden">
            {currentPage && (
              <span className="rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
                <span className="sr-only">Current page: </span>
                {currentPage}
              </span>
            )}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-slate-500 hover:text-navy-900 hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 absolute top-full left-0 right-0 shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-2 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] space-y-1 sm:px-4">
            {mobileLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                end={link.href === '/'}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'block px-3 py-3 rounded-md border-l-4 text-base font-medium',
                    isActive
                      ? 'border-brand-600 bg-brand-50 text-brand-700 font-semibold'
                      : 'border-transparent text-slate-700 hover:text-brand-600 hover:bg-slate-50'
                  )
                }
              >
                {link.name}
              </NavLink>
            ))}
            <a
              href={LOGIN_URL}
              className="block px-3 py-3 rounded-md border-l-4 border-transparent text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-slate-50"
            >
              Login
            </a>
            <div className="mt-4 px-3">
              <a
                href={SIGNUP_URL}
                className="block w-full text-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700"
              >
                Start free trial
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
