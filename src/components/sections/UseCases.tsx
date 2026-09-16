import { motion } from 'framer-motion';
import { Store, Warehouse, Building2, Globe2 } from 'lucide-react';

export function UseCases() {
  const industries = [
    {
      icon: Store,
      name: "Retail Businesses",
      desc: "Manage billing, products, inventory, customers, and daily sales efficiently."
    },
    {
      icon: Warehouse,
      name: "Wholesale & Trading",
      desc: "Manage bulk products, purchases, customers, suppliers, sales, and warehouse stock."
    },
    {
      icon: Globe2,
      name: "Distribution",
      desc: "Track inventory, purchases, sales, customers, and overall operational activity."
    },
    {
      icon: Building2,
      name: "Small & Medium Enterprises",
      desc: "Connect multi-user business operations into one single management system."
    }
  ];

  return (
    <section id="industries" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Designed to Adapt to Different Business Workflows
          </h2>
          <p className="text-lg text-slate-600">
            PayntTax ERP provides a flexible operational foundation suitable for various industries and business models.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {industries.map((ind, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex items-start gap-6 p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg hover:border-brand-200 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0 group-hover:border-brand-300 group-hover:bg-brand-50 transition-colors">
                <ind.icon className="w-8 h-8 text-slate-700 group-hover:text-brand-600 transition-colors" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">{ind.name}</h3>
                <p className="text-slate-600 leading-relaxed">{ind.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
