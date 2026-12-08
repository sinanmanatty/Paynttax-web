// Single place for links into the ERP app. ERP is not hosted yet:
// set VITE_APP_URL / VITE_API_URL at build time when it is (falls back to
// the local docker setup), and the whole site follows.
export const APP_URL = (import.meta.env.VITE_APP_URL as string | undefined) || 'http://localhost:5173';
export const API_URL = (import.meta.env.VITE_API_URL as string | undefined) || 'http://127.0.0.1:8000';

export const LOGIN_URL = `${APP_URL}/login`;
export const SIGNUP_URL = `${APP_URL}/signup`;

/** Sign-up link with the visitor's country preselected in the ERP form. */
export const signupUrlFor = (country?: string) =>
  country ? `${SIGNUP_URL}?country=${encodeURIComponent(country)}` : SIGNUP_URL;

export const SITE = {
  name: 'PAYNTTAX',
  email: 'hello@paynttax.com',
  // TODO BEFORE LAUNCH: real numbers. WhatsApp = digits only with country code.
  // Until then the Contact page and WhatsApp buttons reach nobody.
  whatsapp: '910000000000',
  phone: '+910000000000',
};

export const WHATSAPP_URL = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent('Hi, I want to know more about PAYNTTAX.')}`;

// Product screenshots. Drop real files in /public/shots and set the path.
// null shows a clean placeholder frame.
export const SHOTS = {
  dashboard: '/shots/dashboard.png' as string | null, // e.g. '/shots/dashboard.png'
  pos: '/shots/pos.png' as string | null,
  kot: null as string | null,
  reports: '/shots/reports.png' as string | null,
  stock: '/shots/stock.png' as string | null,
  mobile: '/shots/mobile.png' as string | null,
};
