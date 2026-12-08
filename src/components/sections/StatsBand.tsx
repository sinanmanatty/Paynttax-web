import { Blocks, CalendarCheck, Languages, Store } from 'lucide-react';
import { MODULES } from '@/data/modules';
import { SOLUTIONS } from '@/data/solutions';
import { Container } from '../ui/Blocks';
import { CountUp } from '../ui/Motion';

/** Product facts only. Do not add customer counts or uptime figures without real data. */
export function StatsBand({ trialDays }: { trialDays: number }) {
  const stats = [
    { value: MODULES.length, label: 'Modules in one system', icon: Blocks },
    { value: SOLUTIONS.length, label: 'Business setups', icon: Store },
    { value: 3, label: 'Interface languages', icon: Languages },
    { value: trialDays, label: 'Days of free trial', icon: CalendarCheck },
  ];
  return (
    <section className="bg-navy-900 text-white">
      <Container className="py-12 grid grid-cols-2 lg:grid-cols-4 gap-y-10">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col items-center text-center px-3 lg:border-l lg:border-white/10 lg:first:border-l-0">
            <span className="h-14 w-14 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center">
              <s.icon className="h-7 w-7" />
            </span>
            <p className="mt-4 text-4xl font-bold tabular-nums">
              <CountUp value={s.value} />
            </p>
            <p className="mt-1 text-sm text-slate-300">{s.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
