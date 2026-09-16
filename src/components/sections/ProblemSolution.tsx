import { ArrowRight, FileSpreadsheet, Calculator, FolderTree, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function ProblemSolution() {
  const problems = [
    { icon: FileSpreadsheet, text: "Scattered business information" },
    { icon: Calculator, text: "Manual billing & repetitive data entry" },
    { icon: FolderTree, text: "Inventory confusion & difficult tracking" },
  ];

  return (
    <section className="py-24 bg-slate-50 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Managing a Growing Business Shouldn't Mean Managing More Spreadsheets
          </h2>
          <p className="text-lg text-slate-600 text-balance">
            As your business grows, using multiple disconnected tools creates confusion, errors, and wastes time. 
            <strong> PayntTax brings your operations together in one connected ERP.</strong>
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Before: The Problem */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1 w-full"
          >
            <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-red-100 text-red-700 text-sm font-semibold rounded-bl-xl rounded-tr-xl">
                BEFORE
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-8 mt-2">The Scattered Approach</h3>
              
              <div className="space-y-6">
                {problems.map((prob, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                      <prob.icon className="w-6 h-6 text-slate-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-700">{prob.text}</div>
                      <div className="text-sm text-slate-500 mt-1">Leads to human errors, lack of visibility, and difficult reporting.</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Messy UI abstraction */}
              <div className="mt-8 pt-8 border-t border-slate-100 relative h-32 opacity-50">
                <div className="absolute top-0 left-4 w-40 h-16 bg-slate-200 rounded rotate-[-5deg] shadow-sm"></div>
                <div className="absolute top-8 left-20 w-48 h-20 bg-slate-300 rounded rotate-[3deg] shadow-md z-10"></div>
                <div className="absolute top-4 right-4 w-32 h-24 bg-slate-200 rounded rotate-[-8deg] shadow-sm"></div>
              </div>
            </div>
          </motion.div>

          {/* Transition Arrow */}
          <div className="hidden lg:flex items-center justify-center shrink-0 text-slate-300">
            <ArrowRight className="w-12 h-12" />
          </div>

          {/* After: The Solution */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex-1 w-full"
          >
            <div className="bg-navy-950 rounded-2xl p-8 border border-navy-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 px-4 py-1.5 bg-brand-500 text-white text-sm font-semibold rounded-bl-xl rounded-tr-xl">
                AFTER
              </div>
              <h3 className="text-xl font-bold text-white mb-8 mt-2">The PayntTax ERP Way</h3>
              
              <div className="space-y-6">
                {[
                  "Centralized ERP system",
                  "Connected operations & automated calculations",
                  "Organized records with real-time visibility"
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-brand-900/50 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-brand-400" />
                    </div>
                    <div>
                      <div className="font-semibold text-slate-200">{text}</div>
                      <div className="text-sm text-slate-400 mt-1">Manage everything from one single source of truth.</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Clean UI abstraction */}
              <div className="mt-8 pt-8 border-t border-navy-800 relative h-32">
                <div className="absolute top-4 left-0 right-0 h-8 bg-navy-800/50 rounded flex gap-2 p-2">
                  <div className="w-1/4 bg-brand-500/20 rounded"></div>
                  <div className="w-1/4 bg-brand-500/20 rounded"></div>
                  <div className="w-1/2 bg-brand-500/20 rounded"></div>
                </div>
                <div className="absolute top-16 left-0 right-0 h-12 bg-navy-800/50 rounded flex gap-2 p-2">
                   <div className="w-full bg-brand-500/10 rounded"></div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
