import { 
  ShoppingCart, FileText, Package, Truck, 
  Users, Briefcase, CreditCard, Receipt, 
  Wallet, BarChart3, Settings 
} from 'lucide-react';
import { motion } from 'framer-motion';

export function CoreModules() {
  const modules = [
    {
      icon: ShoppingCart,
      name: "Sales Management",
      desc: "Manage sales transactions, invoices, customers, and payments from one place.",
      benefit: "Better control over sales and business performance."
    },
    {
      icon: FileText,
      name: "Billing & Invoicing",
      desc: "Create and manage professional invoices and billing transactions efficiently.",
      benefit: "Faster billing and reduced manual work."
    },
    {
      icon: Package,
      name: "Inventory Management",
      desc: "Track products, stock levels, stock movements, and inventory availability.",
      benefit: "Reduce stock-related mistakes and improve control."
    },
    {
      icon: Truck,
      name: "Purchase Management",
      desc: "Manage purchases, suppliers, purchase transactions, and incoming stock.",
      benefit: "Better purchasing visibility and stock planning."
    },
    {
      icon: Users,
      name: "Customer Management",
      desc: "Maintain organized customer information and transaction history.",
      benefit: "Easy access to customer records and better follow-up."
    },
    {
      icon: Briefcase,
      name: "Supplier Management",
      desc: "Manage supplier details and purchase relationships.",
      benefit: "Organized supplier information and purchase history."
    },
    {
      icon: CreditCard,
      name: "Payment & Receivables",
      desc: "Track payments, outstanding amounts, and customer dues.",
      benefit: "Know who owes money and improve cash-flow."
    },
    {
      icon: Receipt,
      name: "Expense Management",
      desc: "Record and monitor business expenses in real-time.",
      benefit: "Keep expense records organized and visible."
    },
    {
      icon: Wallet,
      name: "Financial Management",
      desc: "Provide a centralized view of important financial activity.",
      benefit: "Better financial control and informed decisions."
    },
    {
      icon: BarChart3,
      name: "Reports & Analytics",
      desc: "Turn business data into useful reports and insights.",
      benefit: "Understand business performance and identify trends."
    },
    {
      icon: Settings,
      name: "User & Access Management",
      desc: "Support controlled access for business users and staff.",
      benefit: "Role-based access and organized team operations."
    }
  ];

  return (
    <section id="modules" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-navy-950 mb-6">
            Core Modules
          </h2>
          <p className="text-lg text-slate-600">
            A complete suite of tools designed to handle every aspect of your business operations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {modules.map((mod, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-brand-300 shadow-sm hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 flex items-center justify-center mb-5 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                <mod.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">{mod.name}</h3>
              <p className="text-sm text-slate-600 mb-4 h-16">{mod.desc}</p>
              <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-brand-600 uppercase tracking-wider mb-1">Business Benefit</div>
                <div className="text-sm font-medium text-slate-700">{mod.benefit}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
