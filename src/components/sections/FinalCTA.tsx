import { ArrowRight, Mail } from 'lucide-react';

export function FinalCTA() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-white">
      {/* Dynamic Background Pattern */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-navy-950 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* CTA Content */}
            <div className="p-10 md:p-16 flex flex-col justify-center relative">
              <div className="absolute top-0 left-0 w-64 h-64 bg-brand-600 rounded-full blur-[100px] opacity-20"></div>
              
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight relative z-10">
                Ready to Bring Your Business Under Control?
              </h2>
              <p className="text-lg text-brand-100 mb-10 relative z-10">
                See how PayntTax ERP can simplify your daily operations and give you a clearer view of your business.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 relative z-10">
                <a 
                  href="#demo-form"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-bold rounded-full text-brand-900 bg-white hover:bg-slate-50 transition-colors shadow-lg hover:shadow-xl"
                >
                  Request a Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
                <a 
                  href="mailto:hello@paynttax.com"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-navy-700 text-base font-bold rounded-full text-white hover:bg-navy-800 transition-colors"
                >
                  <Mail className="mr-2 w-5 h-5" />
                  Contact Us
                </a>
              </div>
            </div>

            {/* Contact Form Placeholder */}
            <div id="demo-form" className="bg-slate-50 p-10 md:p-16 border-l border-slate-200">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-slate-800 mb-2">Request a Product Demo</h3>
                <p className="text-slate-500 text-sm">Fill out the form below and our team will get in touch to schedule a personalized walkthrough.</p>
              </div>

              {/* Static Frontend Form */}
              <form 
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  alert("Thank you for your interest! This is a static demo form. In a production environment, this would connect to your API or email service.");
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                    <input type="text" id="name" required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white" placeholder="John Doe" />
                  </div>
                  <div>
                    <label htmlFor="business" className="block text-sm font-medium text-slate-700 mb-1">Business Name</label>
                    <input type="text" id="business" required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white" placeholder="Acme Corp" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Work Email</label>
                    <input type="email" id="email" required className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white" placeholder="john@company.com" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <input type="tel" id="phone" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>

                <div>
                  <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Business Type</label>
                  <select id="type" className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white text-slate-700">
                    <option value="">Select an industry</option>
                    <option value="retail">Retail</option>
                    <option value="wholesale">Wholesale & Trading</option>
                    <option value="distribution">Distribution</option>
                    <option value="services">Services</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message (Optional)</label>
                  <textarea id="message" rows={3} className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white resize-none" placeholder="Tell us about your current challenges..."></textarea>
                </div>

                <button type="submit" className="w-full bg-brand-600 hover:bg-brand-700 text-white font-bold py-3.5 px-6 rounded-lg transition-colors shadow-md">
                  Request a Demo
                </button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
