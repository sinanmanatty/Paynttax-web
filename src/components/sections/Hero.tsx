import { ArrowRight, Play, ArrowUpRight, Package } from 'lucide-react';
import { DashboardMockup } from '../mockups/DashboardMockup';
import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-50 rounded-full blur-[100px] opacity-70 -z-10 pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-medium mb-6"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-500"></span>
            One system. Better control. Smarter business decisions.
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-navy-950 mb-6"
          >
            Run Your Business Smarter with <span className="text-brand-600">PayntTax ERP</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto text-balance"
          >
            One powerful ERP to manage sales, billing, inventory, customers, suppliers, finances, and everyday business operations — all in one connected system.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#contact" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-transparent text-base font-medium rounded-full text-white bg-brand-600 hover:bg-brand-700 shadow-md hover:shadow-lg transition-all group"
            >
              Request a Demo
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#features" 
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-slate-200 text-base font-medium rounded-full text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all group"
            >
              <Play className="mr-2 w-5 h-5 text-slate-400 group-hover:text-brand-600 transition-colors" />
              Explore Features
            </a>
          </motion.div>
        </div>

        {/* Dashboard Mockup wrapper with 3D tilt effect on desktop */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="relative max-w-5xl mx-auto perspective-1000"
        >
          {/* Floating UI cards */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -left-6 md:-left-12 top-20 z-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden md:flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
              <ArrowUpRight className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Sales Increased</div>
              <div className="font-bold text-slate-800">+24.5% Today</div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -right-6 md:-right-12 bottom-32 z-20 bg-white p-4 rounded-xl shadow-xl border border-slate-100 hidden md:flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-slate-500 font-medium">Low Stock Alert</div>
              <div className="font-bold text-slate-800">3 Items Reorder</div>
            </div>
          </motion.div>

          <div className="transform-gpu md:rotate-x-12 md:scale-105 transition-transform duration-700 hover:rotate-x-0 hover:scale-100 shadow-2xl rounded-xl">
            <DashboardMockup />
          </div>
          
          {/* Gradient overlay to fade bottom of mockup slightly */}
          <div className="absolute -bottom-1 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent pointer-events-none z-10"></div>
        </motion.div>
      </div>
    </section>
  );
}
