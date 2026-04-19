import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/mockData';
import ProductCard from '@/components/ProductCard';
import { ArrowRight, Leaf, ShieldCheck, Zap, FlaskConical, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[95vh] min-h-[800px] w-full overflow-hidden bg-brand-900">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/functional-bakery-lab-hero/1920/1080" 
            alt="NutriBake Hero" 
            className="h-full w-full object-cover brightness-[0.4] scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-900/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-brand-400/20 via-transparent to-transparent z-10" />
        </div>
        
        <div className="container relative z-20 mx-auto flex h-full flex-col justify-center px-4 md:px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-5xl space-y-12"
          >
            <div className="inline-flex items-center gap-3 rounded-full bg-white/5 backdrop-blur-xl px-6 py-2.5 text-sm font-bold text-brand-300 border border-white/10 shadow-2xl">
              <span className="flex h-2.5 w-2.5 rounded-full bg-brand-400 animate-pulse"></span>
              <span className="tracking-widest uppercase text-[10px]">NutriBake Functional Systems</span>
            </div>
            
            <div className="space-y-4">
              <h1 className="text-6xl sm:text-7xl md:text-9xl lg:text-[12rem] font-serif font-bold leading-[0.9] text-white tracking-tighter">
                NutriBake
              </h1>
              <p className="text-lg md:text-2xl lg:text-4xl font-medium text-brand-200 uppercase tracking-[0.2em] italic">
                Functional Baking for Modern Food Systems
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-6 pt-8">
              <Button 
                onClick={() => navigate('/products')}
                size="lg" 
                className="h-20 px-12 bg-brand-400 text-brand-900 hover:bg-brand-300 rounded-[2rem] text-xl font-bold shadow-2xl transition-all hover:scale-105 active:scale-95"
              >
                Explore Collection <ArrowRight className="ml-3 h-6 w-6" />
              </Button>
              <Button 
                onClick={() => navigate('/about')}
                size="lg" 
                variant="outline" 
                className="h-20 px-12 border-white/20 text-white hover:bg-white/10 rounded-[2rem] text-xl font-bold backdrop-blur-md transition-all hover:scale-105 active:scale-95"
              >
                Our Concept
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Concept Breakdown Section */}
      <section className="py-24 bg-white border-y border-brand-100">
        <div className="container px-4 mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10">
              <div className="space-y-4">
                <Badge className="bg-brand-50 text-brand-900 px-4 py-1.5 rounded-full border-brand-200 font-bold uppercase tracking-widest text-[10px]">Academic Research Foundation</Badge>
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-900 leading-tight">Therapeutic & Nutrition Systems</h2>
              </div>
              
              <div className="space-y-8">
                <div className="p-10 rounded-[2.5rem] bg-brand-50 border border-brand-100 shadow-soft relative overflow-hidden group">
                   <h3 className="text-2xl font-bold text-brand-900 mb-3">Academic Excellence</h3>
                   <p className="text-brand-600 leading-relaxed font-medium text-lg">
                      Integrating principles of Nutrition and Food Science to create products that are safe, acceptable, and nutritionally enhanced under functional supervision.
                   </p>
                </div>

                <div className="p-10 rounded-[2.5rem] bg-brand-900 text-brand-50 border border-brand-800 shadow-premium relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity text-white">
                    <FlaskConical className="h-20 w-20" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">Clinical Objective</h3>
                  <p className="text-brand-200 leading-relaxed font-medium text-lg opacity-90">
                    To formulate specific nutritional delivery systems using functional ingredients like banana flour, nuts, and coconut, under academic bakery laboratory supervision.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
                <div className="aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-premium">
                   <img src="https://picsum.photos/seed/food-science-investigation/1000/1250" className="h-full w-full object-cover" />
                </div>
                <div className="absolute -bottom-10 -left-10 bg-brand-100 p-10 rounded-[2.5rem] shadow-premium max-w-xs space-y-4">
                    <p className="text-sm font-bold text-brand-900 italic">
                        "Bridging the gap between the bakery shelf and the clinical nutrition laboratory."
                    </p>
                    <div className="h-1 w-20 bg-brand-400 rounded-full" />
                </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Benefits Grid */}
      <section className="py-24 bg-brand-50/30">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
             <span className="text-xs uppercase tracking-[0.2em] text-brand-500 font-bold">Why Choose NutriBake</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-900">Functional Benchmarks</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, title: 'High Fiber', desc: 'Promoting digestive health, stable glycemic indices and prolonged satiety.' },
              { icon: Leaf, title: 'Clean Label', desc: 'Strict elimination of artificial preservatives, additives, or chemically modified sugars.' },
              { icon: Zap, title: 'Functional Ingredients', desc: 'Fortified with ancient grains and clinical-grade alternative flours like green banana flour.' },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-12 rounded-[3rem] bg-white border border-brand-100 shadow-soft hover:shadow-premium transition-all text-center"
              >
                <div className="h-20 w-20 bg-brand-50 rounded-3xl flex items-center justify-center mx-auto mb-10 text-brand-900">
                  <benefit.icon className="h-10 w-10" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-brand-900 mb-4">{benefit.title}</h3>
                <p className="text-brand-500 leading-relaxed font-medium text-lg">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
            <div className="space-y-4">
              <Badge className="bg-brand-50 text-brand-900 px-4 py-1 font-bold">Collection Preview</Badge>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-900 leading-tight tracking-tight">System Formulations</h2>
            </div>
            <Button variant="ghost" className="text-brand-900 font-bold hover:bg-brand-50 rounded-xl px-8 h-12 text-lg" onClick={() => navigate('/products')}>
              Browse All Data <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview Section */}
      <section className="py-24 bg-brand-100/30">
        <div className="container px-4 mx-auto">
          <div className="max-w-6xl mx-auto rounded-[4rem] bg-white p-12 md:p-20 shadow-premium border border-brand-100">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                   <span className="text-xs uppercase tracking-[0.2em] text-brand-500 font-bold">Research & Development</span>
                   <h2 className="text-4xl md:text-6xl font-serif font-bold text-brand-900">The Innovators</h2>
                </div>
                <p className="text-xl text-brand-600 font-medium leading-relaxed">
                  Our project team unites food scientists, academic researchers, and artisanal bakers to develop a platform where nutrition meets production efficiency.
                </p>
                <div className="flex flex-wrap gap-4">
                   <Badge variant="outline" className="px-6 py-2 rounded-full border-brand-200 text-brand-900 font-bold">Product Formulation</Badge>
                   <Badge variant="outline" className="px-6 py-2 rounded-full border-brand-200 text-brand-900 font-bold">Nutrition Profiling</Badge>
                   <Badge variant="outline" className="px-6 py-2 rounded-full border-brand-200 text-brand-900 font-bold">Clinical R&D</Badge>
                </div>
                <div className="pt-6">
                  <Button 
                    onClick={() => navigate('/team')}
                    className="h-16 px-10 bg-brand-900 text-white rounded-2xl font-bold shadow-xl text-lg hover:scale-105 transition-transform"
                  >
                    Meet the Research Core
                  </Button>
                </div>
              </div>
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-inner bg-brand-50 border-8 border-white">
                <img src="https://picsum.photos/seed/professional-bakery-scientists/1000/1000" className="h-full w-full object-cover grayscale hover:grayscale-0 transition-all duration-1000" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="container px-4 mx-auto">
          <div className="relative rounded-[3rem] bg-brand-900 overflow-hidden p-12 md:p-24 text-center space-y-8">
            <div className="absolute top-0 left-0 w-full h-1 bg-brand-400" />
            <div className="absolute bottom-0 right-0 p-8 opacity-5">
              <Package className="h-48 w-48 text-white" />
            </div>
            
            <div className="max-w-2xl mx-auto space-y-10">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-7xl font-serif font-bold text-white tracking-tight leading-none italic">
                    NutriBake <br />
                    <span className="text-brand-300 not-italic font-black uppercase text-3xl md:text-5xl">Future Foundation</span>
                </h2>
                <p className="text-xl text-brand-200 font-medium">This project is not intended to diagnose, treat, cure, or prevent any disease.</p>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                <Button onClick={() => navigate('/products')} className="h-16 px-12 bg-white text-brand-900 rounded-2xl font-bold shadow-2xl text-lg hover:scale-105 transition-transform">
                  Explore Formulations
                </Button>
                <Button variant="outline" className="h-16 px-12 border-brand-700 text-white font-bold rounded-2xl text-lg hover:bg-white/10">
                  Project Data
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
