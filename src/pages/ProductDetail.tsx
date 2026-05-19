import { ArrowLeft, CheckCircle2, FileText, Settings, Download, Phone } from "lucide-react";
import { Link, useParams } from "react-router-dom";

export default function ProductDetail() {
  const { id } = useParams();
  
  return (
    <div className="bg-white min-h-screen">
      
      {/* Breadcrumbs */}
      <div className="bg-slate-50 border-b border-slate-200 py-3">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center text-sm text-slate-500">
            <Link to="/products" className="hover:text-industrial-navy transition-colors">Products</Link>
            <span className="mx-2">/</span>
            <Link to="/products?category=Gravimetric Blenders" className="hover:text-industrial-navy transition-colors">Gravimetric Blenders</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900 font-medium truncate">Gravimetric Batch Blender Series G</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-12 lg:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Gallery */}
            <div className="w-full lg:w-1/2">
              <div className="aspect-square bg-slate-100 rounded-sm overflow-hidden border border-slate-200 mb-4 sticky top-24">
                <img src="https://images.unsplash.com/photo-1535402096383-df8192dbfbd2?auto=format&fit=crop&w=1000&q=80" alt="Product" className="w-full h-full object-cover mix-blend-multiply" />
              </div>
            </div>

            {/* Info */}
            <div className="w-full lg:w-1/2 flex flex-col pt-4">
              <div className="mb-2 text-electric-blue font-semibold tracking-wider text-sm uppercase">Category: Gravimetric Blenders</div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-industrial-navy mb-6">Gravimetric Batch Blender Series G</h1>
              
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                The Series G provides unparalleled precision and mixing accuracy for critical extrusion lines, blow molding, and injection applications. Utilizing advanced load cell technology, it strictly controls material usage, driving down resin costs and improving end-product consistency.
              </p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 p-4 border border-slate-100 rounded-sm">
                  <div className="text-xs text-slate-500 uppercase font-medium mb-1">Throughput</div>
                  <div className="font-display font-semibold text-industrial-navy">Up to 4,000 lbs/hr</div>
                </div>
                <div className="bg-slate-50 p-4 border border-slate-100 rounded-sm">
                  <div className="text-xs text-slate-500 uppercase font-medium mb-1">Accuracy</div>
                  <div className="font-display font-semibold text-industrial-navy">± 0.1% of Setting</div>
                </div>
                <div className="bg-slate-50 p-4 border border-slate-100 rounded-sm">
                  <div className="text-xs text-slate-500 uppercase font-medium mb-1">Components</div>
                  <div className="font-display font-semibold text-industrial-navy">Up to 8 Materials</div>
                </div>
                <div className="bg-slate-50 p-4 border border-slate-100 rounded-sm">
                  <div className="text-xs text-slate-500 uppercase font-medium mb-1">Integration</div>
                  <div className="font-display font-semibold text-industrial-navy">Ethernet / Modbus</div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                <Link to="/request-quote" className="bg-electric-blue hover:bg-electric-blue-hover text-white px-8 py-4 rounded-sm font-medium transition-all text-center flex-1 shadow-lg">
                  Request a Quote
                </Link>
                <button className="bg-white border-2 border-industrial-navy hover:bg-slate-50 text-industrial-navy px-8 py-4 rounded-sm font-medium transition-all text-center flex-1 flex items-center justify-center">
                  <Download className="mr-2 h-5 w-5" /> Spec Sheet PDF
                </button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Deep Dive Content */}
      <section className="bg-slate-50 py-16 border-t border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl max-w- mx-auto">
            
            <h2 className="text-2xl font-display font-bold text-industrial-navy mb-6">Features & Benefits</h2>
            <div className="bg-white border border-slate-200 rounded-sm p-8 mb-12">
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  "Self-calibrating algorithms adjust to bulk density variations.",
                  "Removable hoppers for rapid material changeovers without tools.",
                  "Touchscreen PLC interface with intuitive recipe management.",
                  "Vibration management technology ensures accurate weighments.",
                  "Seamless integration into existing plant SCADA systems.",
                  "Heavy-duty industrial steel construction."
                ].map((feature, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="h-5 w-5 text-electric-blue mr-3 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="text-2xl font-display font-bold text-industrial-navy mb-6">Technical Specifications</h2>
            <div className="bg-white border border-slate-200 rounded-sm overflow-hidden mb-12">
              <table className="w-full text-left border-collapse">
                <tbody>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <th className="py-4 px-6 text-sm font-medium text-slate-500 w-1/3">Model Line</th>
                    <td className="py-4 px-6 text-sm text-slate-900 font-medium">Series G 200, 400, 800, 1200</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <th className="py-4 px-6 text-sm font-medium text-slate-500">Power Requirements</th>
                    <td className="py-4 px-6 text-sm text-slate-900 font-medium">115V or 230V, 50/60Hz, 1 Phase</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <th className="py-4 px-6 text-sm font-medium text-slate-500">Compressed Air</th>
                    <td className="py-4 px-6 text-sm text-slate-900 font-medium">80 PSI, clean and dry</td>
                  </tr>
                  <tr className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                    <th className="py-4 px-6 text-sm font-medium text-slate-500">Weigh Chamber Capacity</th>
                    <td className="py-4 px-6 text-sm text-slate-900 font-medium">2kg up to 18kg depending on model</td>
                  </tr>
                  <tr className="hover:bg-slate-50 transition-colors">
                    <th className="py-4 px-6 text-sm font-medium text-slate-500">Construction Material</th>
                    <td className="py-4 px-6 text-sm text-slate-900 font-medium">Carbon steel frame, stainless steel hoppers</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Industrial Assistance CTA */}
            <div className="bg-industrial-navy rounded-sm p-8 flex flex-col md:flex-row items-center justify-between">
              <div className="mb-6 md:mb-0">
                <h3 className="text-xl font-display font-bold text-white mb-2">Need application-specific sizing?</h3>
                <p className="text-slate-400">Our engineers can help specify the exact system for your throughput requirements.</p>
              </div>
              <a href="tel:2818448260" className="bg-transparent border border-white hover:bg-white hover:text-industrial-navy text-white px-6 py-3 rounded-sm font-medium transition-all flex items-center whitespace-nowrap">
                <Phone className="mr-2 h-4 w-4" /> (281) 844-8260
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
