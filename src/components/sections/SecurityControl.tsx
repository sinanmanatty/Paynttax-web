import { motion } from 'framer-motion';
import { Shield, KeyRound, Database, Workflow } from 'lucide-react';

export function SecurityControl() {
  const items = [
    {
      icon: KeyRound,
      title: "User Access Control",
      desc: "Assign specific roles to team members to ensure they only access what they need."
    },
    {
      icon: Database,
      title: "Centralized Business Data",
      desc: "Keep your critical business information in one structured and organized system."
    },
    {
      icon: Workflow,
      title: "Consistent Processes",
      desc: "Enforce standard business workflows for billing, purchasing, and inventory management."
    }
  ];

  return (
    <section className="py-24 bg-navy-950 text-white border-b border-navy-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-900 rounded-full blur-[150px] opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="w-16 h-16 rounded-2xl bg-brand-500/20 text-brand-400 flex items-center justify-center mb-6 border border-brand-500/30">
              <Shield className="w-8 h-8" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Built for Better Business Control
            </h2>
            <p className="text-lg text-slate-300 mb-8">
              PayntTax ERP is designed with business control and structured access in mind, helping you manage operations securely and efficiently.
            </p>
            <div className="flex flex-col gap-4">
              <a href="#contact" className="inline-flex items-center text-brand-400 font-semibold hover:text-brand-300 transition-colors">
                Learn more about our platform structure <span className="ml-2">→</span>
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="grid gap-4">
              {items.map((item, i) => (
                <div key={i} className="bg-navy-900/80 backdrop-blur p-6 rounded-2xl border border-navy-800 flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center shrink-0 border border-navy-700">
                    <item.icon className="w-6 h-6 text-slate-300" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
