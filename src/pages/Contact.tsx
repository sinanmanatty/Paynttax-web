import { useState, type FormEvent } from 'react';
import { Headset, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { PageHeader, Section, btnOutline, btnPrimary } from '../components/ui/Blocks';
import { SITE, WHATSAPP_URL } from '@/config/site';
import { SOLUTIONS } from '@/data/solutions';
import { Reveal } from '../components/ui/Motion';

const CHANNELS = [
  { title: 'WhatsApp', text: 'Start a chat. Fastest way to reach us.', href: WHATSAPP_URL, icon: MessageCircle, tone: 'bg-emerald-600', external: true },
  { title: 'Phone', text: SITE.phone, href: `tel:${SITE.phone}`, icon: Phone, tone: 'bg-brand-600', external: false },
  { title: 'Email', text: SITE.email, href: `mailto:${SITE.email}`, icon: Mail, tone: 'bg-violet-600', external: false },
];

const input =
  'mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base sm:text-sm text-slate-900 focus:border-brand-600 focus:outline-none focus:ring-1 focus:ring-brand-600';

export default function Contact() {
  const [form, setForm] = useState({ name: '', business: '', type: SOLUTIONS[0].name, message: '' });
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });

  const text = `Name: ${form.name}\nBusiness: ${form.business}\nType: ${form.type}\n\n${form.message}`;

  // No backend: the form opens WhatsApp or the mail app with the message filled in.
  const sendWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };
  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent('PAYNTTAX enquiry')}&body=${encodeURIComponent(text)}`;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Talk to us."
        sub="Questions about features, pricing or moving your data. We reply on WhatsApp and email."
        icons={[Headset, MessageCircle, Phone, Mail]}
      />

      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.1}>
                <a
                  href={c.href}
                  target={c.external ? '_blank' : undefined}
                  rel={c.external ? 'noreferrer' : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-1 hover:border-brand-400 hover:shadow-lg"
                >
                  <span className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white ${c.tone}`}>
                    <c.icon className="h-7 w-7" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold text-slate-900">{c.title}</span>
                    <span className="block text-sm text-slate-600 break-words group-hover:text-brand-700">{c.text}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <form onSubmit={sendWhatsApp} className="lg:col-span-2 rounded-2xl border border-slate-200 border-t-4 border-t-brand-600 bg-white p-6 lg:p-8 shadow-xl">
            <h2 className="flex items-center gap-3 text-xl font-bold text-slate-900">
              <Send className="h-5 w-5 text-brand-600" /> Send a message
            </h2>
            <p className="mt-1 text-sm text-slate-600">Fill this in and send it by WhatsApp or email.</p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <label className="text-sm font-medium text-slate-700">
                Your name
                <input required value={form.name} onChange={set('name')} className={input} autoComplete="name" />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Business name
                <input value={form.business} onChange={set('business')} className={input} autoComplete="organization" />
              </label>
              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Enquiry for
                <select value={form.type} onChange={set('type')} className={input}>
                  {SOLUTIONS.map((s) => (
                    <option key={s.id}>{s.name}</option>
                  ))}
                  <option>QR Entry Pass System</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="text-sm font-medium text-slate-700 sm:col-span-2">
                Message
                <textarea required rows={5} value={form.message} onChange={set('message')} className={input} />
              </label>
            </div>
            <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
              <button type="submit" className={btnPrimary}>
                <MessageCircle className="h-5 w-5" /> Send on WhatsApp
              </button>
              <a href={mailto} className={btnOutline}>
                <Mail className="h-5 w-5" /> Send by email
              </a>
            </div>
          </form>
        </div>
      </Section>
    </>
  );
}
