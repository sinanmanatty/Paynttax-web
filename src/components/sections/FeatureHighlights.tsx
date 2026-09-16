import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  TrendingUp, 
  PackageSearch, 
  FileCheck2, 
  PieChart 
} from 'lucide-react';

export function FeatureHighlights() {
  return (
    <section id="features" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-32">
        
        {/* Sales Feature */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:order-1 order-2"
          >
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xl relative w-full aspect-[4/3] flex flex-col">
              {/* Sales UI Mockup */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="text-xl font-bold text-slate-800">Sales Dashboard</div>
                  <div className="text-sm text-slate-500">Today's Activity</div>
                </div>
                <div className="bg-brand-100 text-brand-700 px-3 py-1 rounded text-sm font-semibold">
                  +14% vs yesterday
                </div>
              </div>
              <div className="flex gap-4 mb-6">
                <div className="flex-1 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-sm text-slate-500 mb-1">Total Sales</div>
                  <div className="text-2xl font-bold text-slate-800">$12,450</div>
                </div>
                <div className="flex-1 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
                  <div className="text-sm text-slate-500 mb-1">Invoices</div>
                  <div className="text-2xl font-bold text-slate-800">45</div>
                </div>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-100 shadow-sm p-4 overflow-hidden flex flex-col">
                <div className="text-sm font-semibold text-slate-700 mb-3">Recent Transactions</div>
                <div className="space-y-3">
                  {[1,2,3,4].map((i) => (
                    <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-2 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">C{i}</div>
                        <div>
                          <div className="text-sm font-medium text-slate-800">Customer {i}</div>
                          <div className="text-xs text-slate-500">INV-00{i}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-bold text-slate-800">${(120 * i).toFixed(2)}</div>
                        <div className="text-[10px] text-emerald-600 font-medium bg-emerald-50 px-2 py-0.5 rounded-full inline-block mt-0.5">Paid</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:order-2 order-1"
          >
            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-6">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
              Sales That Stay Under Control
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Track sales activity, invoices, payments, and customer transactions without jumping between different systems.
            </p>
            <ul className="space-y-4">
              {['Faster Operations', 'Better Visibility', 'Organized Records'].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-brand-500 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Inventory Feature */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
              <PackageSearch className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
              Inventory You Can Actually See
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Know your stock position and monitor inventory movement so your team can make better purchasing and sales decisions.
            </p>
            <ul className="space-y-4">
              {['Reduce Stock Surprises', 'Improve Planning', 'Keep Products Organized'].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-amber-500 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xl relative w-full aspect-[4/3] flex flex-col">
              {/* Inventory UI Mockup */}
              <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="text-xl font-bold text-slate-800">Inventory Status</div>
                  <div className="text-sm text-slate-500">Live Stock Levels</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-emerald-500">
                  <div className="text-xs text-slate-500 mb-1">Available Stock</div>
                  <div className="text-xl font-bold text-slate-800">1,245</div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-amber-500">
                  <div className="text-xs text-slate-500 mb-1">Low Stock</div>
                  <div className="text-xl font-bold text-slate-800">23</div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-red-500">
                  <div className="text-xs text-slate-500 mb-1">Out of Stock</div>
                  <div className="text-xl font-bold text-slate-800">5</div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-brand-500">
                  <div className="text-xs text-slate-500 mb-1">Stock Value</div>
                  <div className="text-xl font-bold text-slate-800">$45.2k</div>
                </div>
              </div>
              
              <div className="flex-1 bg-white rounded-xl border border-slate-100 shadow-sm p-4 overflow-hidden">
                <table className="w-full text-left">
                  <thead>
                    <tr className="text-xs text-slate-500 border-b border-slate-100">
                      <th className="pb-2 font-medium">Product</th>
                      <th className="pb-2 font-medium text-right">Qty</th>
                      <th className="pb-2 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm">
                    <tr>
                      <td className="py-2 font-medium text-slate-800">Wireless Mouse</td>
                      <td className="py-2 text-right">145</td>
                      <td className="py-2 text-right"><span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded text-xs">In Stock</span></td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium text-slate-800">Mechanical Keyboard</td>
                      <td className="py-2 text-right">12</td>
                      <td className="py-2 text-right"><span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded text-xs">Low</span></td>
                    </tr>
                    <tr>
                      <td className="py-2 font-medium text-slate-800">USB-C Hub</td>
                      <td className="py-2 text-right">0</td>
                      <td className="py-2 text-right"><span className="text-red-600 bg-red-50 px-2 py-0.5 rounded text-xs">Out</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Billing Feature */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:order-1 order-2"
          >
             <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xl relative w-full aspect-[4/3] flex flex-col justify-center items-center">
              {/* Billing UI Mockup (Invoice) */}
              <div className="w-[85%] bg-white rounded-xl shadow-lg border border-slate-200 p-6 flex flex-col rotate-[-2deg] transition-transform hover:rotate-0">
                <div className="flex justify-between items-start border-b border-slate-100 pb-4 mb-4">
                  <div>
                    <div className="w-8 h-8 rounded bg-brand-600 text-white flex items-center justify-center font-bold text-sm mb-2">P</div>
                    <div className="text-xs text-slate-500">PayntTax Corp</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-bold text-slate-800">INVOICE</div>
                    <div className="text-xs text-slate-500">#INV-2026-045</div>
                  </div>
                </div>
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Billed To:</span>
                    <span className="font-medium text-slate-800">Acme Corporation</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-slate-500">Date:</span>
                    <span className="font-medium text-slate-800">Sep 15, 2026</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded p-3 mb-4">
                  <div className="flex justify-between text-xs font-semibold text-slate-700 border-b border-slate-200 pb-2 mb-2">
                    <span>Description</span>
                    <span>Amount</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600 mb-2">
                    <span>Software License</span>
                    <span>$1,200.00</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Consulting</span>
                    <span>$450.00</span>
                  </div>
                </div>
                <div className="flex justify-between items-center mt-auto border-t border-slate-100 pt-4">
                  <div className="text-xs text-slate-500">Due in 15 days</div>
                  <div className="text-lg font-bold text-slate-800">Total: $1,650.00</div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1 lg:order-2 order-1"
          >
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
              Billing Made Simple
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              PayntTax helps businesses create, manage, and track invoices efficiently without manual errors.
            </p>
            <ul className="space-y-4">
              {['Faster billing process', 'Less repetitive work', 'Better invoice organization', 'Easier payment tracking'].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Analytics Feature */}
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
              <PieChart className="w-6 h-6" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
              Turn Business Data Into Better Decisions
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              Get a clearer picture of your business performance without manually combining information from different spreadsheets.
            </p>
            <ul className="space-y-4">
              {['Sales & Purchase Trends', 'Expense Tracking', 'Revenue Visibility'].map((benefit, i) => (
                <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-purple-500 shrink-0" />
                  {benefit}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 shadow-xl relative w-full aspect-[4/3] flex flex-col">
              {/* Analytics UI Mockup */}
               <div className="flex justify-between items-center mb-6">
                <div>
                  <div className="text-xl font-bold text-slate-800">Business Overview</div>
                  <div className="text-sm text-slate-500">Year to Date</div>
                </div>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-slate-100 shadow-sm p-5 flex flex-col mb-4">
                <div className="text-sm font-semibold text-slate-700 mb-4">Revenue vs Expenses</div>
                <div className="flex-1 flex items-end justify-between gap-3 pb-2">
                  {[30, 50, 40, 70, 60, 90, 80].map((h, i) => (
                     <div key={i} className="w-full flex justify-center gap-1 group">
                       <div className="w-1/2 bg-brand-500 rounded-t-sm transition-all duration-300 group-hover:bg-brand-600" style={{ height: `${h}%` }}></div>
                       <div className="w-1/2 bg-rose-400 rounded-t-sm transition-all duration-300 group-hover:bg-rose-500" style={{ height: `${h * 0.6}%` }}></div>
                     </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 h-24">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Receivables</div>
                    <div className="text-lg font-bold text-slate-800">$14.5k</div>
                  </div>
                  <div className="w-8 h-8 rounded-full border-4 border-emerald-400 border-r-transparent rotate-45"></div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between">
                  <div>
                    <div className="text-xs text-slate-500 mb-1">Payables</div>
                    <div className="text-lg font-bold text-slate-800">$8.2k</div>
                  </div>
                   <div className="w-8 h-8 rounded-full border-4 border-rose-400 border-l-transparent -rotate-45"></div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
