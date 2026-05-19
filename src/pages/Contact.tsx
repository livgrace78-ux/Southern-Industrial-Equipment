import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-industrial-navy py-16 lg:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-white mb-6">Contact Us</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto font-light">Get in touch with Southern Industrial Equipment for technical inquiries, equipment quotes, and engineering support.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16 -mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-sm shadow-xl border border-slate-100 flex items-start h-full">
              <Phone className="h-8 w-8 text-electric-blue mr-4 shrink-0" />
              <div>
                <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-1">Direct Line</h3>
                <a href="tel:2818448260" className="text-2xl font-display font-bold text-industrial-navy hover:text-electric-blue transition-colors block mb-2">(281) 844-8260</a>
                <p className="text-sm text-slate-600">Connect directly with our equipment specialists.</p>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-sm shadow-xl border border-slate-100 flex items-start h-full">
              <Mail className="h-8 w-8 text-electric-blue mr-4 shrink-0" />
              <div>
                <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-1">Email Sales & Support</h3>
                <a href="mailto:Troy@extrusionsolutions.net" className="text-lg font-display font-bold text-industrial-navy hover:text-electric-blue transition-colors block mb-2 break-all">Troy@extrusionsolutions.net</a>
                <p className="text-sm text-slate-600">Send us your RFQs or technical specifications.</p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-sm shadow-xl border border-slate-100 flex items-start h-full">
              <MapPin className="h-8 w-8 text-electric-blue mr-4 shrink-0" />
              <div>
                <h3 className="text-sm uppercase tracking-wider font-semibold text-slate-500 mb-1">Headquarters</h3>
                <div className="text-lg font-display font-bold text-industrial-navy mb-2">Texas, USA</div>
                <p className="text-sm text-slate-600">Serving manufacturing operations across North America.</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-sm shadow-xl border border-slate-100">
            <h2 className="text-2xl font-display font-bold text-industrial-navy mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Full Name *</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Company</label>
                  <input type="text" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-all" />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Email Address *</label>
                  <input type="email" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-all" required />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number</label>
                  <input type="tel" className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-all" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message or Inquiry Details *</label>
                <textarea rows={6} className="w-full bg-slate-50 border border-slate-200 px-4 py-3 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-all" required placeholder="How can we assist you with your equipment needs?"></textarea>
              </div>

              <button type="button" className="bg-industrial-navy hover:bg-slate-800 text-white px-8 py-4 rounded-sm font-medium transition-all text-lg shadow-lg">
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>

    </div>
  );
}
