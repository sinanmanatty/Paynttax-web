import { 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Users, 
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  Bell,
  Search,
  Menu,
  ChevronDown,
  LayoutDashboard,
  FileText,
  CreditCard,
  Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface DashboardMockupProps {
  className?: string;
  animate?: boolean;
}

export function DashboardMockup({ className, animate = true }: DashboardMockupProps) {
  return (
    <div className={cn("rounded-xl overflow-hidden border border-slate-200 bg-white shadow-2xl flex flex-col md:flex-row h-[600px] w-full text-left", className)}>
      {/* Sidebar */}
      <div className="w-64 bg-slate-50 border-r border-slate-200 hidden md:flex flex-col">
        <div className="p-4 border-b border-slate-200 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">P</div>
          <span className="font-semibold text-slate-800">PayntTax</span>
        </div>
        <div className="p-4 flex-1 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2 bg-brand-50 text-brand-700 rounded-md font-medium text-sm">
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <ShoppingCart className="w-4 h-4" />
            Sales
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <FileText className="w-4 h-4" />
            Invoices
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <Package className="w-4 h-4" />
            Inventory
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <Users className="w-4 h-4" />
            Customers
          </div>
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <CreditCard className="w-4 h-4" />
            Payments
          </div>
        </div>
        <div className="p-4 border-t border-slate-200">
          <div className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-md font-medium text-sm transition-colors">
            <Settings className="w-4 h-4" />
            Settings
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-slate-50/50">
        {/* Header */}
        <div className="h-16 border-b border-slate-200 bg-white flex items-center justify-between px-6 shrink-0">
          <div className="flex items-center gap-4 md:hidden">
            <Menu className="w-5 h-5 text-slate-500" />
            <div className="font-semibold text-slate-800">PayntTax</div>
          </div>
          <div className="hidden md:flex items-center gap-2 text-slate-400 bg-slate-100 px-3 py-1.5 rounded-md w-64">
            <Search className="w-4 h-4" />
            <span className="text-sm">Search...</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell className="w-5 h-5 text-slate-500" />
              <div className="absolute 1 top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-medium text-sm">JS</div>
              <ChevronDown className="w-4 h-4 text-slate-500 hidden sm:block" />
            </div>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="p-6 overflow-hidden flex-1 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-slate-800">Overview</h1>
            <div className="text-sm text-slate-500 bg-white px-3 py-1.5 rounded-md border border-slate-200">This Month</div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Revenue', value: '$84,590', icon: Wallet, trend: '+12.5%', isUp: true },
              { label: 'Total Sales', value: '1,245', icon: ShoppingCart, trend: '+8.2%', isUp: true },
              { label: 'Low Stock Items', value: '12', icon: Package, trend: '-2.4%', isUp: false },
              { label: 'Active Customers', value: '8,549', icon: Users, trend: '+18.1%', isUp: true },
            ].map((metric, i) => (
              <motion.div 
                key={i}
                initial={animate ? { opacity: 0, y: 10 } : false}
                animate={animate ? { opacity: 1, y: 0 } : false}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col gap-3"
              >
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-slate-50 rounded-lg">
                    <metric.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className={cn("flex items-center gap-1 text-xs font-medium", metric.isUp ? "text-emerald-600" : "text-red-600")}>
                    {metric.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {metric.trend}
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-slate-800">{metric.value}</div>
                  <div className="text-sm text-slate-500 font-medium">{metric.label}</div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
            {/* Chart Area */}
            <motion.div 
              initial={animate ? { opacity: 0, y: 10 } : false}
              animate={animate ? { opacity: 1, y: 0 } : false}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-semibold text-slate-800">Revenue vs Expenses</h3>
                <BarChart3 className="w-5 h-5 text-slate-400" />
              </div>
              <div className="flex-1 flex items-end justify-between gap-2 pb-4">
                {[40, 70, 45, 90, 65, 85, 100, 60, 80].map((height, i) => (
                  <div key={i} className="w-full flex justify-center gap-1">
                    <motion.div 
                      initial={animate ? { height: 0 } : false}
                      animate={animate ? { height: `${height}%` } : false}
                      transition={{ delay: 0.5 + (i * 0.05), duration: 0.8, type: 'spring' }}
                      className="w-1/2 bg-brand-500 rounded-t-sm" 
                    />
                    <motion.div 
                      initial={animate ? { height: 0 } : false}
                      animate={animate ? { height: `${height * 0.6}%` } : false}
                      transition={{ delay: 0.6 + (i * 0.05), duration: 0.8, type: 'spring' }}
                      className="w-1/2 bg-brand-200 rounded-t-sm" 
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-slate-400 px-2 pt-2 border-t border-slate-100 mt-auto">
                <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span>
              </div>
            </motion.div>

            {/* Recent Transactions */}
            <motion.div 
              initial={animate ? { opacity: 0, y: 10 } : false}
              animate={animate ? { opacity: 1, y: 0 } : false}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 flex flex-col"
            >
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold text-slate-800">Recent Invoices</h3>
                <span className="text-xs text-brand-600 font-medium">View All</span>
              </div>
              <div className="space-y-4 overflow-y-auto pr-2 flex-1">
                {[
                  { id: 'INV-2041', name: 'Acme Corp', amount: '$1,200.00', status: 'Paid' },
                  { id: 'INV-2042', name: 'Global Tech', amount: '$3,450.00', status: 'Pending' },
                  { id: 'INV-2043', name: 'Stark Ind.', amount: '$850.00', status: 'Paid' },
                  { id: 'INV-2044', name: 'Wayne Ent.', amount: '$5,200.00', status: 'Overdue' },
                  { id: 'INV-2045', name: 'Umbrella Corp', amount: '$1,150.00', status: 'Pending' },
                ].map((invoice, i) => (
                  <div key={i} className="flex justify-between items-center pb-3 border-b border-slate-50 last:border-0 last:pb-0">
                    <div>
                      <div className="text-sm font-medium text-slate-800">{invoice.name}</div>
                      <div className="text-xs text-slate-500">{invoice.id}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-semibold text-slate-800">{invoice.amount}</div>
                      <div className={cn(
                        "text-[10px] px-1.5 py-0.5 rounded-full font-medium inline-block mt-1",
                        invoice.status === 'Paid' ? 'bg-emerald-100 text-emerald-700' :
                        invoice.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      )}>
                        {invoice.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
