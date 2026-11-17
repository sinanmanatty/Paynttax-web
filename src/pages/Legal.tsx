import { PageHeader, Section } from '../components/ui/Blocks';
import { SITE } from '@/config/site';

// DRAFT TEXT. Not reviewed by a lawyer. Replace before public launch.
const DRAFT = true;

type Block = { h: string; p: string[] };

const PRIVACY: Block[] = [
  { h: 'What we collect', p: ['Account details you give at signup: company name, your name, email and mobile number.', 'Business data you enter in PAYNTTAX: items, customers, suppliers, transactions and reports.', 'Usage records such as login times and activity logs.'] },
  { h: 'How we use it', p: ['To provide the service, secure your account, send service messages and give support.', 'We do not sell your data.'] },
  { h: 'Your business data', p: ['Data you enter belongs to you. Each company’s data is kept separate from every other company’s.', 'You can export your data at any time, including after a subscription ends, for the retention period.'] },
  { h: 'Retention', p: ['Data is kept while your account is active. After a subscription ends, data is kept for a limited period and then deleted. The period will be stated here before launch.'] },
  { h: 'Contact', p: [`Questions about privacy: ${SITE.email}.`] },
];

const TERMS: Block[] = [
  { h: 'The service', p: ['PAYNTTAX is a cloud ERP provided on subscription. These terms apply when you create an account.'] },
  { h: 'Trial', p: ['New accounts get a 14-day free trial. No card is needed. When the trial ends without payment, the account becomes read-only.'] },
  { h: 'Fees and tax', p: ['Plans are billed in advance. Prices exclude GST or VAT, which is added on the invoice.'] },
  { h: 'Your responsibilities', p: ['Keep your login details safe. You are responsible for the accuracy of the data you enter and for meeting your own tax filing duties.'] },
  { h: 'Suspension', p: ['We may suspend accounts used for abuse or fraud.'] },
  { h: 'Contact', p: [`Questions about these terms: ${SITE.email}.`] },
];

function Legal({ title, blocks }: { title: string; blocks: Block[] }) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} />
      <Section>
        <div className="max-w-3xl">
          {DRAFT && (
            <div className="mb-8 rounded-md border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
              Draft. This text is a placeholder and will be replaced before launch.
            </div>
          )}
          {blocks.map((b) => (
            <div key={b.h} className="mb-8">
              <h2 className="text-lg font-semibold text-slate-900">{b.h}</h2>
              {b.p.map((t) => (
                <p key={t} className="mt-2 text-slate-600 leading-relaxed">{t}</p>
              ))}
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

export const Privacy = () => <Legal title="Privacy Policy" blocks={PRIVACY} />;
export const Terms = () => <Legal title="Terms of Service" blocks={TERMS} />;
