import { motion } from "motion/react";
import { ArrowRight, Settings, BarChart3, ShieldCheck, Cpu, Factory, Cog, CheckCircle2, ChevronRight, Play } from "lucide-react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="w-full">
      {/* SECTION 1: HERO */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center bg-industrial-navy overflow-hidden">
        {/* Background Visuals Placeholder - Would be an actual video or high-res image */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-industrial-navy via-industrial-navy/80 to-transparent z-10" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1565106430482-8f6e1f341416?q=80&w=2940&auto=format&fit=crop')] bg-cover bg-center opacity-30" />
          {/* subtle animated overlay grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] z-[5]" />
        </div>

        <div className="container relative z-20 mx-auto px-4 md:px-6">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center text-electric-blue font-medium text-sm tracking-widest uppercase mb-6"
            >
              <span className="w-8 h-[2px] bg-electric-blue mr-3"></span>
              Southern Industrial Equipment
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.1] tracking-tight mb-6"
            >
              Advanced Extrusion & <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Industrial Process Solutions</span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-lg md:text-xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light"
            >
              Precision-engineered equipment and industrial systems for extrusion, blown film, wire & cable, plastics processing, and manufacturing operations.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 mb-16"
            >
              <Link to="/request-quote" className="group bg-electric-blue hover:bg-electric-blue-hover text-white px-8 py-4 rounded-sm font-medium transition-all flex items-center justify-center text-lg">
                Request a Quote
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/products" className="group bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:bg-slate-800 text-white px-8 py-4 rounded-sm font-medium transition-all flex items-center justify-center text-lg">
                Explore Products
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-6 pt-8 border-t border-slate-800/60"
            >
               {[
                 "Trusted Industrial Specialists",
                 "Serving North America",
                 "Engineered Process Solutions",
                 "Responsive Technical Support"
               ].map((text, i) => (
                 <div key={i} className="flex items-center text-slate-400 text-sm">
                   <ShieldCheck className="h-4 w-4 text-electric-blue mr-2 shrink-0" />
                   {text}
                 </div>
               ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-slate-500 hidden md:flex"
        >
            <span className="text-xs uppercase tracking-widest mb-2 font-medium">Scroll</span>
            <div className="w-[1px] h-12 bg-slate-700 overflow-hidden">
                <motion.div 
                    animate={{ y: [0, 48, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                    className="w-full h-1/2 bg-electric-blue"
                />
            </div>
        </motion.div>
      </section>

      {/* SECTION 2: FEATURED PRODUCT CATEGORIES */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div className="max-w-2xl">
              <h2 className="text-industrial-navy font-display font-bold text-3xl md:text-4xl lg:text-5xl tracking-tight mb-4">Precision Engineered <br/>Equipment Systems</h2>
              <p className="text-slate-600 text-lg">High-performance industrial solutions designed to optimize your manufacturing throughput and reduce operational waste.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-electric-blue font-medium hover:text-industrial-navy transition-colors mt-6 md:mt-0">
              View Complete Catalog <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: "Air Rings", desc: "Advanced bubble cooling systems for improved gauge control and output.", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800" },
              { title: "Gravimetric Blenders", desc: "Precision multi-component blending for accurate material dosing.", img: "https://images.unsplash.com/photo-1535402096383-df8192dbfbd2?auto=format&fit=crop&q=80&w=800" },
              { title: "Recycling Systems", desc: "High-efficiency scrap recovery and pelletizing solutions.", img: "https://images.unsplash.com/photo-1611273426858-450d8e3c9cce?auto=format&fit=crop&q=80&w=800" },
              { title: "Extrusion Pumps", desc: "Stable melt pressure delivery for critical extrusion processes.", img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=800" }
            ].map((cat, i) => (
              <Link key={i} to={`/products?category=${encodeURIComponent(cat.title)}`} className="group block relative overflow-hidden rounded-sm bg-slate-100 aspect-[4/5]">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/40 transition-colors duration-500 z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-industrial-navy/90 via-industrial-navy/30 to-transparent z-10" />
                <img src={cat.img} alt={cat.title} className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                
                <div className="absolute inset-0 z-20 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="text-white font-display font-semibold text-2xl mb-2">{cat.title}</h3>
                    <p className="text-slate-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">{cat.desc}</p>
                    <div className="flex items-center text-electric-blue text-sm font-medium">
                      Learn More <ChevronRight className="ml-1 h-4 w-4" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 md:hidden text-center">
             <Link to="/products" className="inline-flex items-center justify-center bg-slate-100 text-industrial-navy font-medium px-6 py-3 rounded-sm w-full">
              View Complete Catalog <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: WHY CHOOSE US */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-industrial-navy font-display font-bold text-3xl md:text-4xl tracking-tight mb-4">Why Partner With Southern Industrial Equipment</h2>
            <p className="text-slate-600 text-lg">Delivering enterprise-level reliability, engineering expertise, and decisive technical support to manufacturing facilities across North America.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Cog, title: "Engineering Expertise", desc: "Decades of deep technical knowledge in extrusion and polymer processing systems." },
              { icon: Settings, title: "Precision Equipment", desc: "Sourcing and integrating only the highest-tier, high-tolerance industrial machinery." },
              { icon: ShieldCheck, title: "Long-Term Reliability", desc: "Equipment designed for 24/7 continuous operation in harsh industrial environments." },
              { icon: BarChart3, title: "Process Optimization", desc: "Data-driven system tuning to maximize throughput and minimize resin waste." },
              { icon: Cpu, title: "Custom Integration", desc: "Seamless integration of new components into existing PLC and automation frameworks." },
              { icon: Factory, title: "Technical Support", desc: "Responsive, expert troubleshooting to minimize costly production downtime." }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-8 border border-slate-100 shadow-sm hover:shadow-md hover:border-electric-blue/30 transition-all rounded-sm group">
                <div className="w-12 h-12 bg-slate-50 text-industrial-navy rounded-sm flex items-center justify-center mb-6 group-hover:bg-electric-blue group-hover:text-white transition-colors">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-display font-semibold text-industrial-navy mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-slate-200">
            {[
              { value: "30+", label: "Years Experience" },
              { value: "20+", label: "Equipment Categories" },
              { value: "500+", label: "Systems Integrated" },
              { value: "100%", label: "Commitment to Quality" }
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-display font-bold text-industrial-navy mb-2">{stat.value}</div>
                <div className="text-slate-500 font-medium uppercase tracking-wider text-xs">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: INDUSTRIES SERVED */}
      <section className="py-24 bg-industrial-navy text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
           <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight mb-4">Industries We Serve</h2>
           <p className="text-slate-400 text-lg max-w-2xl mx-auto mb-16">Providing robust process solutions tailored to the unique demands of specific manufacturing sectors.</p>
           
           <div className="flex flex-wrap justify-center gap-4">
              {["Plastics Manufacturing", "Blown Film Production", "Packaging Manufacturing", "Wire & Cable Manufacturing", "Recycling Operations", "Polymer Processing", "Industrial Production"].map((ind, i) => (
                <Link to="/industries" key={i} className="px-6 py-3 border border-slate-700 bg-slate-800/50 hover:bg-electric-blue hover:border-electric-blue rounded-full text-sm font-medium transition-all">
                  {ind}
                </Link>
              ))}
           </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section className="py-24 bg-electric-blue relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2940')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Optimize Your Manufacturing Process</h2>
          <p className="text-white/90 text-xl font-light mb-10 max-w-2xl mx-auto">Connect with our industrial equipment specialists today to discuss your next modernization project or equipment upgrade.</p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link to="/request-quote" className="bg-industrial-navy hover:bg-slate-900 text-white px-8 py-4 rounded-sm font-medium transition-all w-full sm:w-auto text-lg shadow-2xl">
              Request a Quote
            </Link>
            <a href="tel:2818448260" className="bg-transparent border border-white hover:bg-white hover:text-electric-blue text-white px-8 py-4 rounded-sm font-medium transition-all w-full sm:w-auto text-lg">
              Call (281) 844-8260
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
