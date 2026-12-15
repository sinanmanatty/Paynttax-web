import { MessageCircle, Mail, QrCode, ScanLine, Smartphone, ShieldCheck, Users, UserCheck, HandHelping, Crown, Shield, Check } from 'lucide-react';
import { Container, PageHeader, Section, SectionHeading, Card } from '../ui/Blocks';
import { Reveal } from '../ui/Motion';
import { QRServices } from './QRServices';
import { SITE, WHATSAPP_URL } from '@/config/site';

export function QRContactBand() {
  return (
    <section className="bg-brand-600 text-white">
      <Container className="py-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Planning an event or gated entry?</h2>
          <p className="mt-2 text-brand-100">Tell us about it and we will set up your QR passes.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white text-brand-700 font-semibold hover:bg-brand-50 transition-colors">
            <MessageCircle className="h-5 w-5" /> Chat on WhatsApp
          </a>
          <a href={`mailto:${SITE.email}?subject=${encodeURIComponent('QR Entry Pass System enquiry')}`} className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/40 font-semibold text-white hover:bg-white/10 transition-colors">
            <Mail className="h-5 w-5" /> Email us
          </a>
        </div>
      </Container>
    </section>
  );
}

const ADMIN = [
  'Live dashboard and gate monitor',
  'Day-by-day attendance',
  'Usage and reset policy for single or multi-day passes',
  'Entry logs and audit trail',
  'Excel and PDF reports',
];

export function QRFeaturesView() {
  return (
    <>
      <PageHeader
        eyebrow="QR Entry Pass System"
        title="Everything the gate needs, in one system"
        sub="Issue passes, scan them at every gate and watch attendance live."
        icons={[QrCode, ScanLine, Smartphone, ShieldCheck]}
      />
      <QRServices />
      <Section tone="muted">
        <SectionHeading eyebrow="For admins" title="Admin features" />
        <ul className="grid sm:grid-cols-2 gap-3">
          {ADMIN.map((a) => (
            <li key={a} className="flex items-start gap-2 text-slate-700">
              <Check className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" /> {a}
            </li>
          ))}
        </ul>
      </Section>
      <QRContactBand />
    </>
  );
}

const ROLES = [
  { icon: UserCheck, name: 'Visitor', text: 'Registers with a mobile OTP, then views, downloads or shares the pass.' },
  { icon: ScanLine, name: 'Gate staff', text: 'Scans passes with a phone camera. Limited to their assigned gates.' },
  { icon: HandHelping, name: 'Volunteer', text: 'Hands out unassigned passes one at a time, and nothing else.' },
  { icon: Shield, name: 'Admin', text: 'Manages passes, gates, policies and reports.' },
  { icon: Crown, name: 'Event Admin', text: 'Runs one event and can reach nothing of any other event.' },
];

export function QRSolutionsView() {
  return (
    <>
      <PageHeader
        eyebrow="QR Entry Pass System"
        title="One system, five roles"
        sub="Each person sees only what their role needs."
        icons={[Users, ScanLine, QrCode, ShieldCheck]}
      />
      <Section>
        <SectionHeading eyebrow="Who uses it" title="Roles" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {ROLES.map((r, i) => (
            <Reveal key={r.name} delay={(i % 3) * 0.08} className="h-full">
              <Card className="h-full">
                <span className="h-12 w-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center"><r.icon className="h-6 w-6" /></span>
                <h3 className="mt-3 font-semibold text-slate-900">{r.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{r.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
      <QRContactBand />
    </>
  );
}

export function QRPricingView() {
  return (
    <>
      <PageHeader
        eyebrow="QR Entry Pass System"
        title="Pricing on request"
        sub="QR pass projects are quoted for your event or site. ERP plans are priced separately."
        icons={[QrCode, ScanLine]}
      />
      <Section>
        <Card>
          <h2 className="text-xl font-bold text-slate-900">Tell us about your event</h2>
          <p className="mt-2 text-slate-600">Share the number of visitors, gates and days. We will reply with a quote on WhatsApp or email.</p>
        </Card>
      </Section>
      <QRContactBand />
    </>
  );
}
