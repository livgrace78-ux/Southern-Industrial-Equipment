import { Search, Filter, ArrowRight } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

const productCategories = [
  "Air Rings", "Automatic Gauge Control", "Blown Film Bubble Management",
  "Chillers", "Crossheads / Tooling", "Diameter Gauges", "Diverter Valves",
  "Dryers", "Extrusion Pumps", "Gravimetric Blenders", "Gravimetric Extrusion Control",
  "Recycling Systems", "Screen Changers", "Shredders", "Spark Testers / Fault Locators",
  "Surface Treaters - Film & Sheet", "Temperature Control Units", "Thermal Cleaning Systems",
  "Wire & Cable Systems", "Wire & Cable Handling"
];

// Placeholder products
const productsList = [
  { id: 1, name: "High-Performance Air Ring HD-300", category: "Air Rings", desc: "Dual-lip air ring designed for high output blown film extrusion lines." },
  { id: 2, name: "Gravimetric Batch Blender Series G", category: "Gravimetric Blenders", desc: "Precision multi-ingredient weighing and blending for strict process control." },
  { id: 3, name: "Melt Extrusion Pump EP-40", category: "Extrusion Pumps", desc: "Ensures constant volumetric output, eliminating surging and improving gauge control." },
  { id: 4, name: "Continuous Screen Changer", category: "Screen Changers", desc: "Uninterrupted filtration system for heavily contaminated recycling processes." },
  { id: 5, name: "Wire Insulation Crosshead", category: "Crossheads / Tooling", desc: "Precision tooling for uniform wire and cable coating at high line speeds." },
  { id: 6, name: "Inline Edge Trim Shredder", category: "Shredders", desc: "Direct recovery of film edge trim back into the production cycle." },
  { id: 7, name: "Fluid Bed Thermal Cleaner", category: "Thermal Cleaning Systems", desc: "Safe removal of polymer buildup from dies, breaker plates, and extruder parts." },
  { id: 8, name: "Corona Surface Treater", category: "Surface Treaters - Film & Sheet", desc: "Enhances surface tension for improved printing, coating, and lamination adhesion." },
];

export default function Products() {
  const [searchParams] = useSearchParams();
  const currentCategory = searchParams.get('category');

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Page Header */}
      <div className="bg-industrial-navy py-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Industrial Equipment Catalog</h1>
          <p className="text-slate-300 text-lg max-w-2xl">Browse our comprehensive portfolio of process equipment, components, and systems for extrusion and manufacturing facilities.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar / Filters */}
          <div className="w-full lg:w-1/4">
            <div className="bg-white p-6 border border-slate-200 rounded-sm shadow-sm sticky top-24">
              <h3 className="font-display font-bold text-lg text-industrial-navy mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2" /> Browse Categories
              </h3>
              
              <div className="space-y-1 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                <Link to="/products" className={`block px-3 py-2 text-sm rounded-sm transition-colors ${!currentCategory ? 'bg-slate-100 font-semibold text-electric-blue' : 'text-slate-600 hover:bg-slate-50 hover:text-industrial-navy'}`}>
                  All Products
                </Link>
                {productCategories.map(cat => (
                  <Link 
                    key={cat} 
                    to={`/products?category=${encodeURIComponent(cat)}`}
                    className={`block px-3 py-2 text-sm rounded-sm transition-colors ${currentCategory === cat ? 'bg-slate-100 font-semibold text-electric-blue' : 'text-slate-600 hover:bg-slate-50 hover:text-industrial-navy'}`}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="w-full lg:w-3/4">
            
            {/* Search Bar */}
            <div className="mb-8 flex">
              <div className="relative w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search equipment, specs, or models..." 
                  className="w-full bg-white border border-slate-200 pl-12 pr-4 py-4 rounded-sm focus:ring-2 focus:ring-electric-blue outline-none transition-shadow"
                />
              </div>
              <button className="bg-industrial-navy text-white px-8 font-medium hover:bg-slate-800 transition-colors rounded-r-sm -ml-1 z-10">
                Search
              </button>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {productsList.map(prod => (
                <div key={prod.id} className="bg-white border border-slate-200 rounded-sm overflow-hidden hover:border-electric-blue/40 hover:shadow-lg transition-all group flex flex-col h-full">
                  <div className="aspect-[4/3] bg-slate-100 relative overflow-hidden">
                    <div className="absolute inset-0 bg-industrial-navy/5 group-hover:bg-transparent transition-colors z-10"></div>
                    <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt={prod.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100" />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="text-xs font-semibold text-electric-blue uppercase tracking-wider mb-2">{prod.category}</div>
                    <h3 className="font-display font-bold text-lg text-industrial-navy mb-3 line-clamp-2">{prod.name}</h3>
                    <p className="text-sm text-slate-600 mb-6 flex-grow line-clamp-3">{prod.desc}</p>
                    <Link to={`/products/${prod.id}`} className="inline-flex items-center text-sm font-medium text-industrial-navy group-hover:text-electric-blue transition-colors mt-auto">
                      View Specifications <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Placeholder */}
            <div className="mt-12 flex justify-center">
              <nav className="flex items-center space-x-2">
                <button className="px-4 py-2 border border-slate-200 bg-white text-slate-500 rounded-sm hover:bg-slate-50 transition-colors disabled:opacity-50">Prev</button>
                <button className="px-4 py-2 border border-electric-blue bg-electric-blue text-white rounded-sm font-medium">1</button>
                <button className="px-4 py-2 border border-slate-200 bg-white text-slate-700 rounded-sm hover:bg-slate-50 transition-colors">2</button>
                <button className="px-4 py-2 border border-slate-200 bg-white text-slate-700 rounded-sm hover:bg-slate-50 transition-colors">3</button>
                <button className="px-4 py-2 border border-slate-200 bg-white text-slate-700 rounded-sm hover:bg-slate-50 transition-colors">Next</button>
              </nav>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
