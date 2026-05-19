import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../../lib/utils";

const productCategories = [
  "Air Rings", "Automatic Gauge Control", "Blown Film Bubble Management",
  "Chillers", "Crossheads / Tooling", "Diameter Gauges", "Diverter Valves",
  "Dryers", "Extrusion Pumps", "Gravimetric Blenders", "Gravimetric Extrusion Control",
  "Recycling Systems", "Screen Changers", "Shredders", "Spark Testers / Fault Locators",
  "Surface Treaters - Film & Sheet", "Temperature Control Units", "Thermal Cleaning Systems",
  "Wire & Cable Systems", "Wire & Cable Handling"
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [desktopMegaMenuOpen, setDesktopMegaMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDesktopMegaMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products", hasMegaMenu: true },
    { name: "Industries", path: "/industries" },
    { name: "Processes", path: "/processes" },
    { name: "About", path: "/about" },
    { name: "Resources", path: "/resources" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans",
        isScrolled ? "bg-white text-slate-900 shadow-md py-2" : "bg-industrial-navy text-white py-4"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 z-50 relative">
            <div className="font-display font-bold text-2xl tracking-tighter leading-none flex flex-col">
              <span className={cn(isScrolled ? "text-slate-900" : "text-white")}>SOUTHERN</span>
              <span className="text-electric-blue text-sm uppercase tracking-widest">Industrial Equipment</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <div 
                key={link.name} 
                className="relative"
                onMouseEnter={() => link.hasMegaMenu && setDesktopMegaMenuOpen(true)}
                onMouseLeave={() => link.hasMegaMenu && setDesktopMegaMenuOpen(false)}
              >
                <Link
                  to={link.path}
                  className={cn(
                    "flex items-center text-sm font-medium transition-colors hover:text-electric-blue",
                    location.pathname === link.path && !isScrolled ? "text-electric-blue border-b-2 border-electric-blue pb-1" : "",
                    location.pathname === link.path && isScrolled ? "text-electric-blue font-semibold" : ""
                  )}
                >
                  {link.name}
                  {link.hasMegaMenu && <ChevronDown className="ml-1 h-4 w-4" />}
                </Link>
                
                {/* Mega Menu */}
                {link.hasMegaMenu && (
                  <AnimatePresence>
                    {desktopMegaMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[800px] bg-white text-slate-900 shadow-2xl rounded-xl border border-slate-100 overflow-hidden"
                      >
                        <div className="grid grid-cols-3 gap-0 p-6">
                            <div className="col-span-1 bg-slate-50 -my-6 -ml-6 p-6 border-r border-slate-100">
                                <h3 className="text-lg font-display font-bold mb-2">Our Solutions</h3>
                                <p className="text-sm text-slate-500 mb-6">Explore our comprehensive range of precision-engineered industrial equipment for extrusion and processing.</p>
                                <Link to="/products" className="text-electric-blue text-sm font-medium flex items-center hover:underline">
                                    View All Products <ChevronRight className="h-4 w-4 ml-1" />
                                </Link>
                            </div>
                            <div className="col-span-2 grid grid-cols-2 gap-x-6 gap-y-2 pl-6">
                                {productCategories.slice(0, 14).map((cat) => (
                                    <Link key={cat} to={`/products?category=${encodeURIComponent(cat)}`} className="text-sm text-slate-600 hover:text-electric-blue hover:translate-x-1 transition-all flex items-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-slate-300 mr-2"></div>
                                        {cat}
                                    </Link>
                                ))}
                                <Link to="/products" className="text-sm text-electric-blue font-medium mt-2 flex items-center">
                                    + 6 More Categories
                                </Link>
                            </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden lg:flex items-center space-x-6">
            <a href="tel:2818448260" className="flex items-center text-sm font-medium hover:text-electric-blue transition-colors">
              <Phone className="h-4 w-4 mr-2" />
              (281) 844-8260
            </a>
            <Link
              to="/request-quote"
              className="bg-electric-blue hover:bg-electric-blue-hover text-white px-6 py-2.5 rounded-sm font-medium transition-all shadow-lg hover:shadow-electric-blue/25"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-current"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white text-slate-900 border-b border-slate-200 overflow-hidden shadow-xl"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="px-4 py-3 text-base font-medium rounded-md hover:bg-slate-50 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-slate-200 my-2"></div>
              <a href="tel:2818448260" className="px-4 py-3 flex items-center text-base font-medium text-slate-600">
                <Phone className="h-5 w-5 mr-3 text-electric-blue" />
                (281) 844-8260
              </a>
              <Link
                to="/request-quote"
                className="mx-4 mt-2 mb-4 bg-electric-blue text-white text-center px-6 py-3 rounded-sm font-medium"
              >
                Request a Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
