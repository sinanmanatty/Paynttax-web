import { motion } from 'framer-motion';
import { X, Check } from 'lucide-react';

export function Comparison() {
  const badApproach = [
    "Multiple disconnected spreadsheets",
    "Separate customer and supplier records",
    "Manual calculations and duplicate entry",
    "Difficult to track payments and stock",
    "Repetitive, time-consuming daily work",
    "Limited visibility into business health"
  ];

  const payntTaxApproach = [
    "Centralized business management",
    "Connected operations in one system",
    "Organized records and automated math",
    "Better visibility into stock and cash flow",
    "Reduced manual work and fewer errors",
    "Clear business reporting and insights"
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Move From Scattered Tools to One Connected System
          </h2>
          <p className="text-lg text-slate-600">
            See the difference between managing your business manually versus using a modern ERP.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          {/* Traditional Approach */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex-1 bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-200"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-slate-800 mb-2">Traditional Approach</h3>
              <p className="text-slate-500">Managing with scattered tools</p>
            </div>
            <ul className="space-y-5">
              {badApproach.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-red-100 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-4 h-4 text-red-600" />
                  </div>
                  <span className="text-slate-600 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PayntTax ERP */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-1 bg-navy-950 rounded-3xl p-8 md:p-10 border-2 border-brand-500 relative shadow-2xl"
          >
            <div className="absolute top-0 right-8 -translate-y-1/2">
              <span className="bg-brand-500 text-white text-xs font-bold px-3 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
                The Better Way
              </span>
            </div>
            <div className="mb-8">
              <h3 className="text-2xl font-bold text-white mb-2">PayntTax ERP</h3>
              <p className="text-brand-200">Everything connected in one place</p>
            </div>
            <ul className="space-y-5">
              {payntTaxApproach.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 mt-0.5 border border-brand-500/50">
                    <Check className="w-4 h-4 text-brand-400" />
                  </div>
                  <span className="text-slate-200 font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
