import { motion } from 'framer-motion';
import { 
  ShoppingCart, Wallet, 
  Package, Truck, Users, 
  ArrowLeftRight, BarChart3,
  ArrowDown,
  ArrowRight
} from 'lucide-react';

export function ERPEcosystem() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Everything Your Business Needs.<br />Connected in One ERP.
          </h2>
          <p className="text-lg text-slate-600">
            When your business data is connected, your business becomes easier to manage. 
            Instead of collecting information from different places, get a clearer view from one central system.
          </p>
        </div>

        {/* Visual Ecosystem Diagram */}
        <div className="relative max-w-5xl mx-auto py-10 md:py-20 hidden md:block">
          {/* Central Node */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="w-48 h-48 bg-navy-950 rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-white relative"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center text-white font-bold text-2xl mb-2 shadow-inner">
                P
              </div>
              <div className="text-white font-bold text-xl">PayntTax</div>
              <div className="text-brand-400 font-medium text-sm">ERP CORE</div>
              
              {/* Pulse effect */}
              <div className="absolute inset-0 rounded-full border border-brand-500 animate-ping opacity-20"></div>
            </motion.div>
          </div>

          {/* Connectors (SVG) */}
          <svg className="absolute inset-0 w-full h-full z-0" style={{ pointerEvents: 'none' }}>
            <motion.path d="M 250,200 L 512,250" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.path d="M 750,200 L 512,250" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.path d="M 250,400 L 512,350" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.path d="M 750,400 L 512,350" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.path d="M 512,100 L 512,200" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
            <motion.path d="M 512,500 L 512,400" stroke="#e2e8f0" strokeWidth="2" strokeDasharray="6 6" fill="none" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} transition={{ duration: 1 }} />
          </svg>

          {/* Surrounding Nodes */}
          <div className="grid grid-cols-3 gap-y-32 relative z-10">
            {/* Top Left */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <ShoppingCart className="w-8 h-8 text-brand-500 mb-3" />
                <h3 className="font-bold text-slate-800">Sales</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowDown className="w-3 h-3" />
                  <span className="text-xs font-medium">Billing</span>
                </div>
              </div>
            </div>

            {/* Top Center */}
            <div className="flex flex-col items-center justify-start -mt-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <Users className="w-8 h-8 text-emerald-500 mb-3" />
                <h3 className="font-bold text-slate-800">Customers</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-xs font-medium">Transactions</span>
                </div>
              </div>
            </div>

            {/* Top Right */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <Package className="w-8 h-8 text-amber-500 mb-3" />
                <h3 className="font-bold text-slate-800">Purchases</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowDown className="w-3 h-3" />
                  <span className="text-xs font-medium">Inventory</span>
                </div>
              </div>
            </div>

            {/* Bottom Left */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <Wallet className="w-8 h-8 text-indigo-500 mb-3" />
                <h3 className="font-bold text-slate-800">Finances</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-xs font-medium">Payments</span>
                </div>
              </div>
            </div>

            {/* Bottom Center */}
            <div className="flex flex-col items-center justify-end -mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <BarChart3 className="w-8 h-8 text-purple-500 mb-3" />
                <h3 className="font-bold text-slate-800">Reports</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowLeftRight className="w-3 h-3" />
                  <span className="text-xs font-medium">Insights</span>
                </div>
              </div>
            </div>

            {/* Bottom Right */}
            <div className="flex flex-col items-center justify-center">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-slate-100 flex flex-col items-center w-48 transition-transform hover:-translate-y-1">
                <Truck className="w-8 h-8 text-rose-500 mb-3" />
                <h3 className="font-bold text-slate-800">Suppliers</h3>
                <div className="flex items-center gap-1 mt-2 text-slate-400">
                  <ArrowRight className="w-3 h-3" />
                  <span className="text-xs font-medium">Sourcing</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile alternative */}
        <div className="md:hidden grid grid-cols-2 gap-4">
           {/* Fallback simple grid for mobile */}
           {[
             { name: "Sales & Billing", icon: ShoppingCart },
             { name: "Inventory", icon: Package },
             { name: "Customers", icon: Users },
             { name: "Finances", icon: Wallet },
             { name: "Reports", icon: BarChart3 },
             { name: "Suppliers", icon: Truck },
           ].map((item, i) => (
             <div key={i} className="bg-slate-50 p-4 rounded-xl border border-slate-100 flex flex-col items-center text-center">
               <item.icon className="w-6 h-6 text-brand-600 mb-2" />
               <span className="font-semibold text-sm text-slate-800">{item.name}</span>
             </div>
           ))}
           <div className="col-span-2 mt-4 bg-navy-950 p-6 rounded-xl flex items-center justify-center gap-4 text-white">
             <div className="w-10 h-10 bg-brand-600 rounded-lg flex items-center justify-center font-bold">P</div>
             <div>
               <div className="font-bold">PayntTax ERP</div>
               <div className="text-xs text-brand-300">Central Hub</div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
}
