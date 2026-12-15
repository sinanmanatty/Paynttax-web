import { Smartphone, ScanLine, Printer, Users, Activity, ShieldCheck, FileSpreadsheet } from 'lucide-react';
import { Reveal } from '../ui/Motion';
import { Card, Section, SectionHeading } from '../ui/Blocks';

const FEATURES = [
  { icon: Smartphone, title: 'OTP registration', text: 'Visitors register with a mobile OTP, then view, download or share their personal QR pass.' },
  { icon: Printer, title: 'Bulk printed passes', text: 'Print A4 sheets of QR and serial only, and assign them to visitors later.' },
  { icon: ScanLine, title: 'Multi-gate phone scanning', text: 'Gate staff scan with a phone camera. Each result shows allowed or denied and is logged.' },
  { icon: Users, title: 'Volunteer handout', text: 'Volunteers hand out unassigned passes one at a time. Gate staff see only their own gates.' },
  { icon: Activity, title: 'Live attendance', text: 'Live dashboard, gate monitor and day-by-day attendance. Passes work once or across several days.' },
  { icon: FileSpreadsheet, title: 'Reports and audit', text: 'Entry logs, audit trail, usage and reset policy. Export to Excel and PDF.' },
];

export function QRServices({ tone = 'white' }: { tone?: 'white' | 'muted' }) {
  return (
    <Section tone={tone}>
      <SectionHeading
        eyebrow="Features"
        title="What the QR Entry Pass System does"
        sub="Secure QR passes for events: issue, scan and track entry from one place."
      />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 0.08} className="h-full">
            <Card className="h-full">
              <span className="h-12 w-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center">
                <f.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-3 font-semibold text-slate-900">{f.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{f.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
      <div className="mt-6 flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
        <ShieldCheck className="h-5 w-5 shrink-0 text-brand-600 mt-0.5" />
        <p>
          The QR holds only a signed token: no name, phone or ID. The database stores a hash, so a leaked database cannot
          produce working passes. Every scan is logged, and each event admin sees only their own event.
        </p>
      </div>
    </Section>
  );
}
