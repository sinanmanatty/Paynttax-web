import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function FAQ() {
  const faqs = [
    {
      q: "What is PayntTax ERP?",
      a: "PayntTax ERP is a complete business management platform designed to help modern businesses organize their operations, reduce manual work, and get better control over their day-to-day activities."
    },
    {
      q: "What can I manage with PayntTax?",
      a: "You can manage sales, billing, inventory, purchases, customers, suppliers, payments, expenses, reports, and user access—all from one connected system."
    },
    {
      q: "Is PayntTax suitable for small businesses?",
      a: "Yes. The platform is designed to support both small and growing businesses, helping you build a stronger operational foundation as you expand."
    },
    {
      q: "Can multiple users use the system?",
      a: "Yes. PayntTax includes user and access management, allowing you to assign specific roles to team members so they can access the tools they need."
    },
    {
      q: "Can PayntTax help manage inventory?",
      a: "Yes, our inventory module allows you to track products, monitor stock levels, view stock movements, and identify low-stock items easily."
    },
    {
      q: "Can I track customer payments?",
      a: "Absolutely. The system allows you to track customer payments, view outstanding receivables, and improve your overall cash-flow visibility."
    },
    {
      q: "Can I manage purchases and suppliers?",
      a: "Yes, you can maintain organized supplier records, manage purchase transactions, and track incoming stock."
    },
    {
      q: "Does PayntTax provide reports?",
      a: "Yes. The system turns your business data into useful reports and analytics, helping you understand business performance and make informed decisions."
    },
    {
      q: "Can PayntTax be customized for my business?",
      a: "Specific business requirements and workflows can be discussed during a product and demo consultation."
    },
    {
      q: "Can I request a demo?",
      a: "Yes! You can request a demo using the form below or by contacting our team directly."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-slate-600">
            Have questions about PayntTax ERP? Here are some of the most common questions we get.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div 
                  key={index} 
                  className={cn(
                    "bg-white border rounded-xl overflow-hidden transition-all duration-300",
                    isOpen ? "border-brand-300 shadow-md" : "border-slate-200 shadow-sm hover:border-brand-200"
                  )}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  >
                    <span className="font-bold text-slate-800 pr-8">{faq.q}</span>
                    <ChevronDown 
                      className={cn(
                        "w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300",
                        isOpen ? "rotate-180 text-brand-600" : ""
                      )} 
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-5 text-slate-600 leading-relaxed border-t border-slate-50 pt-4">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
