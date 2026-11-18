import { useState, type FormEvent } from 'react';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import { Card, PageHeader, Section, btnOutline, btnPrimary } from '../components/ui/Blocks';
import { SITE, WHATSAPP_URL } from '@/config/site';
import { SOLUTIONS } from '@/data/solutions';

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
      <PageHeader eyebrow="Contact" title="Talk to us." sub="Questions about features, pricing or moving your data. We reply on WhatsApp and email." />

      <Section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Card>
              <MessageCircle className="h-6 w-6 text-emerald-600" />
              <h2 className="mt-3 font-semibold text-slate-900">WhatsApp</h2>
              <p className="mt-1 text-sm text-slate-600">Fastest way to reach us.</p>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">
                Start a chat
              </a>
            </Card>
            <Card>
              <Phone className="h-6 w-6 text-brand-600" />
              <h2 className="mt-3 font-semibold text-slate-900">Phone</h2>
              <a href={`tel:${SITE.phone}`} className="mt-1 inline-block text-sm text-slate-700 hover:text-brand-600">{SITE.phone}</a>
            </Card>
            <Card>
              <Mail className="h-6 w-6 text-brand-600" />
              <h2 className="mt-3 font-semibold text-slate-900">Email</h2>
              <a href={`mailto:${SITE.email}`} className="mt-1 inline-block text-sm text-slate-700 hover:text-brand-600">{SITE.email}</a>
            </Card>
          </div>

          <form onSubmit={sendWhatsApp} className="lg:col-span-2 rounded-lg border border-slate-200 bg-white p-6 lg:p-8">
            <h2 className="text-xl font-bold text-slate-900">Send a message</h2>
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
                Business type
                <select value={form.type} onChange={set('type')} className={input}>
                  {SOLUTIONS.map((s) => (
                    <option key={s.id}>{s.name}</option>
                  ))}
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
