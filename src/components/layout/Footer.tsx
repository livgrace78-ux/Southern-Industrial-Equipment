import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, ChevronRight, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-industrial-navy text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <div className="font-display font-bold text-2xl tracking-tighter leading-none flex flex-col">
                <span className="text-white">SOUTHERN</span>
                <span className="text-electric-blue text-sm uppercase tracking-widest">Industrial Equipment</span>
              </div>
            </Link>
            <p className="text-sm text-slate-400 mb-6 leading-relaxed">
              Precision-engineered process equipment and advanced industrial solutions for extrusion, blown film, plastics processing, and wire & cable operations across North America.
            </p>
            <div className="flex space-x-4">
               {/* Social placeholders if needed */}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Products & Systems</Link></li>
              <li><Link to="/industries" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Industries Served</Link></li>
              <li><Link to="/processes" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Process Solutions</Link></li>
              <li><Link to="/case-studies" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Case Studies</Link></li>
              <li><Link to="/about" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> About Us</Link></li>
              <li><Link to="/resources" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Technical Resources</Link></li>
            </ul>
          </div>

          {/* Core Categories */}
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Core Equipment</h4>
            <ul className="space-y-3">
              <li><Link to="/products?category=Air%20Rings" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Air Rings & Bubble Mgt</Link></li>
              <li><Link to="/products?category=Gravimetric%20Blenders" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Gravimetric Blending</Link></li>
              <li><Link to="/products?category=Extrusion%20Pumps" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Extrusion Pumps</Link></li>
              <li><Link to="/products?category=Recycling%20Systems" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Recycling Systems</Link></li>
              <li><Link to="/products?category=Wire%20%26%20Cable%20Systems" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Wire & Cable Systems</Link></li>
              <li><Link to="/products?category=Thermal%20Cleaning%20Systems" className="text-sm hover:text-electric-blue transition-colors flex items-center"><ChevronRight className="h-3 w-3 mr-2" /> Thermal Cleaning Systems</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display font-semibold mb-6">Contact & Support</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-electric-blue mr-3 shrink-0" />
                <span className="text-sm">Texas, United States<br/>Serving North America</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-electric-blue mr-3 shrink-0" />
                <a href="tel:2818448260" className="text-sm hover:text-white transition-colors">(281) 844-8260</a>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-electric-blue mr-3 shrink-0" />
                <a href="mailto:Troy@extrusionsolutions.net" className="text-sm hover:text-white transition-colors">Troy@extrusionsolutions.net</a>
              </li>
            </ul>
            <div className="mt-6">
                <Link to="/request-quote" className="inline-flex items-center justify-center text-sm font-medium border border-slate-700 bg-slate-800/50 hover:bg-electric-blue hover:border-electric-blue text-white px-4 py-2.5 rounded-sm transition-all w-full">
                    Request an Equipment Quote <ArrowUpRight className="ml-2 h-4 w-4" />
                </Link>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-xs text-slate-500 mb-4 md:mb-0">
            &copy; {currentYear} Southern Industrial Equipment. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link to="#" className="text-xs text-slate-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="#" className="text-xs text-slate-500 hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/contact" className="text-xs text-slate-500 hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
