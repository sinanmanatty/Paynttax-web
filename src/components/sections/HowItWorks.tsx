import { motion } from 'framer-motion';
import { Settings, Layers, Link, BarChart } from 'lucide-react';

export function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: Settings,
      title: "Set Up Your Business",
      desc: "Configure your business information, products, users, and basic settings."
    },
    {
      num: "02",
      icon: Layers,
      title: "Start Managing Operations",
      desc: "Handle sales, billing, purchases, inventory, customers, suppliers, and expenses."
    },
    {
      num: "03",
      icon: Link,
      title: "Keep Everything Connected",
      desc: "Business transactions automatically remain organized within the same ERP system."
    },
    {
      num: "04",
      icon: BarChart,
      title: "Understand Your Business",
      desc: "Use reports and dashboards to monitor performance and make better decisions."
    }
  ];

  return (
    <section className="py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            How It Works
          </h2>
          <p className="text-lg text-slate-600">
            A simple process to bring your entire business operation under control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-200 -translate-y-1/2 z-0"></div>

          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative z-10 flex flex-col items-center text-center group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border-2 border-brand-100 flex items-center justify-center mb-6 shadow-sm group-hover:border-brand-500 group-hover:shadow-md transition-all">
                <step.icon className="w-7 h-7 text-brand-600" />
              </div>
              <div className="text-brand-600 font-bold text-sm tracking-wider mb-2">STEP {step.num}</div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
