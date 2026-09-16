import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Settings2, PackageCheck, LineChart, Target, Folders, Maximize2 } from 'lucide-react';

export function Benefits() {
  const benefits = [
    {
      icon: Clock,
      title: "Save Time",
      desc: "Reduce repetitive manual tasks and keep business information organized in one place."
    },
    {
      icon: ShieldCheck,
      title: "Reduce Manual Errors",
      desc: "Centralized workflows help reduce duplicate entry and calculation mistakes."
    },
    {
      icon: Settings2,
      title: "Improve Business Control",
      desc: "See and manage important business activity from one connected system."
    },
    {
      icon: PackageCheck,
      title: "Know Your Inventory",
      desc: "Understand stock availability and movement more easily without guessing."
    },
    {
      icon: LineChart,
      title: "Track Money Better",
      desc: "Monitor payments, receivables, expenses, and overall financial activity."
    },
    {
      icon: Target,
      title: "Make Better Decisions",
      desc: "Use reports and business data instead of relying only on assumptions."
    },
    {
      icon: Folders,
      title: "Keep Everything Organized",
      desc: "Customers, suppliers, products, sales, purchases, invoices, and expenses stay in one place."
    },
    {
      icon: Maximize2,
      title: "Scale With Your Business",
      desc: "Build a stronger operational foundation as your business continues to grow."
    }
  ];

  return (
    <section id="benefits" className="py-24 bg-navy-950 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-900 rounded-full blur-[120px] opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-800 rounded-full blur-[120px] opacity-30 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Why Businesses Choose an ERP Like PayntTax
          </h2>
          <p className="text-lg text-slate-300">
            A solid operational foundation helps you focus on growth instead of managing scattered paperwork.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="bg-navy-900/50 backdrop-blur-sm p-6 rounded-2xl border border-navy-800 hover:border-brand-500/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center mb-5 border border-navy-700">
                <benefit.icon className="w-6 h-6 text-brand-400" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
