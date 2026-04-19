import { motion } from 'motion/react';
import { Badge } from '@/components/ui/badge';
import { Target, Zap, Users, ShieldCheck, Leaf, FlaskConical } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function About() {
  return (
    <div className="flex flex-col pb-32">
      {/* Header */}
      <section className="bg-brand-900 py-32 text-brand-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.1) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="container mx-auto px-4 text-center space-y-6 relative z-10">
          <Badge className="bg-brand-400 text-brand-900 border-none px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px]">The NutriBake Story</Badge>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif font-bold tracking-tight"
          >
            Innovation in Every Crumb
          </motion.h1>
          <p className="text-brand-200 text-xl max-w-2xl mx-auto font-medium">Merging clinical nutrition with the art of high-end bakery production.</p>
        </div>
      </section>

      {/* Section 1: About NutriBake */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] text-brand-500 font-bold">Scientific Foundation</span>
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-900 leading-tight">Bridging Academic Research & Functional Baking</h2>
              </div>
              <div className="space-y-6 text-lg text-brand-600 leading-relaxed font-medium">
                <p>
                  This project integrates principles of Nutrition and Food Science to create products that are not only safe and acceptable but also nutritionally enhanced. Developed in a dedicated bakery and confectionery laboratory under academic supervision, we aim to bridge the gap between traditional bakery items and functional therapeutic foods.
                </p>
                <div className="p-8 rounded-[2rem] bg-brand-50 border-l-4 border-brand-900 italic">
                  "Conventional bakery products are generally high in refined flour, sugar, and unhealthy fats while being low in fiber and essential nutrients. NutriBake addresses this gap with nutrient-dense, clean-label alternatives."
                </div>
              </div>
            </div>
            <div className="rounded-[3rem] overflow-hidden shadow-premium aspect-square bg-brand-50 border border-brand-100">
              <img 
                src="https://picsum.photos/seed/bakery-science-clinical/1000/1000" 
                className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" 
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Aim & Objectives */}
      <section className="py-24 bg-brand-50/30">
        <div className="container mx-auto px-4">
           <div className="max-w-4xl mx-auto space-y-12">
              <div className="text-center space-y-4">
                <h2 className="text-4xl font-serif font-bold text-brand-900">Project Mission</h2>
                <p className="text-brand-600 font-medium">Clear objectives driving our therapeutic formulation efforts.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-10 rounded-[2.5rem] shadow-soft border border-brand-100">
                   <h3 className="text-xl font-bold text-brand-900 mb-6 flex items-center gap-3">
                      <Target className="h-5 w-5 text-brand-400" /> Primary Aim
                   </h3>
                   <p className="text-brand-600 font-medium leading-relaxed uppercase tracking-wide text-sm">
                      To develop nutritionally enhanced and therapeutic bakery and confectionery products using functional ingredients such as banana flour, nuts, and coconut.
                   </p>
                </div>
                <div className="bg-white p-10 rounded-[2.5rem] shadow-soft border border-brand-100">
                   <h3 className="text-xl font-bold text-brand-900 mb-6 flex items-center gap-3">
                      <Leaf className="h-5 w-5 text-brand-400" /> Key Objectives
                   </h3>
                   <ul className="space-y-4 text-brand-600 font-medium text-sm">
                      <li className="flex gap-3">
                         <span className="h-5 w-5 rounded-full bg-brand-900 text-brand-50 flex items-center justify-center text-[10px] shrink-0">1</span>
                         <span>Formulate products using bioactive components like resistant starch and healthy fats.</span>
                      </li>
                      <li className="flex gap-3">
                         <span className="h-5 w-5 rounded-full bg-brand-900 text-brand-50 flex items-center justify-center text-[10px] shrink-0">2</span>
                         <span>Improve the nutritional profile of conventional calorie-dense bakery items.</span>
                      </li>
                      <li className="flex gap-3">
                         <span className="h-5 w-5 rounded-full bg-brand-900 text-brand-50 flex items-center justify-center text-[10px] shrink-0">3</span>
                         <span>Maintain sensory quality and consumer acceptability through rigorous testing.</span>
                      </li>
                   </ul>
                </div>
              </div>
           </div>
        </div>
      </section>

      {/* Scientific Justification & References */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1 space-y-6">
               <h2 className="text-3xl font-serif font-bold text-brand-900">Scientific Justification</h2>
               <p className="text-brand-600 font-medium leading-relaxed">
                  Our formulations are backed by global health organizations and clinical research platforms.
               </p>
               <div className="space-y-4 pt-6">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-50 border border-brand-100">
                     <ShieldCheck className="h-6 w-6 text-brand-900" />
                     <span className="text-xs font-bold text-brand-900 uppercase tracking-widest">HACCP Controlled</span>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-brand-50 border border-brand-100">
                     <FlaskConical className="h-6 w-6 text-brand-900" />
                     <span className="text-xs font-bold text-brand-900 uppercase tracking-widest">Lab Characterization</span>
                  </div>
               </div>
            </div>
            
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
               {[
                 { 
                    org: 'NCBI', 
                    title: 'National Center for Biotechnology Information', 
                    desc: 'Supports use of banana flour for resistant starch content and gluten-free gut health benefits.',
                    path: 'https://www.ncbi.nlm.nih.gov/'
                 },
                 { 
                    org: 'WHO', 
                    title: 'World Health Organization', 
                    desc: 'Highlights the critical importance of incorporating nuts and healthy fats into daily dietary profiles.',
                    path: 'https://www.who.int/'
                 },
                 { 
                    org: 'USDA', 
                    title: 'United States Department of Agriculture', 
                    desc: 'Primary reference for ingredient justification and fiber content validation in composite doughs.',
                    path: 'https://www.usda.gov/'
                 },
                 { 
                    org: 'Academic', 
                    title: 'Nutrition & Food Science Dept.', 
                    desc: 'Institutional supervision ensuring clinical safety, microbial stability, and sensory alignment.',
                    path: '#'
                 }
               ].map((ref, i) => (
                 <motion.div 
                   key={i}
                   whileHover={{ y: -5 }}
                   className="p-8 rounded-[2rem] border border-brand-100 bg-brand-50/50 space-y-4"
                 >
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-brand-300">{ref.org}</span>
                    <h4 className="font-bold text-brand-900 text-sm leading-tight">{ref.title}</h4>
                    <p className="text-xs text-brand-600 leading-relaxed font-medium">{ref.desc}</p>
                 </motion.div>
               ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Unique Factors */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="rounded-[3rem] bg-brand-900 text-brand-50 p-12 md:p-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 opacity-5">
              <Leaf className="h-64 w-64 text-white" />
            </div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">What Makes Us Unique?</h2>
                <div className="space-y-8">
                  <div className="flex gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-brand-400/20 text-brand-300 flex items-center justify-center shrink-0 border border-brand-400/30">
                      <Leaf className="h-7 w-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Banana Flour Innovation</h4>
                      <p className="text-brand-200 font-medium opacity-80 leading-relaxed text-lg">
                        Our use of green banana flour introduces resistant starch, a critical prebiotic fiber that traditional flours lack, aiding in metabolism and digestive health.
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-6">
                    <div className="h-14 w-14 rounded-2xl bg-brand-400/20 text-brand-300 flex items-center justify-center shrink-0 border border-brand-400/30">
                      <FlaskConical className="h-7 w-7" />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white mb-2">Functional Approach</h4>
                      <p className="text-brand-200 font-medium opacity-80 leading-relaxed text-lg">
                        We don't just "bake" - we formulate. Each crumb is measured for its nutritional improvement and functional impact on satiety and blood sugar levels.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative aspect-square">
                <div className="absolute inset-4 rounded-[2.5rem] border border-brand-400/30 -z-10 animate-pulse" />
                <img 
                    src="https://picsum.photos/seed/functional-ingredients-data/800/800" 
                    className="h-full w-full object-cover rounded-[2.5rem] shadow-2xl grayscale hover:grayscale-0 transition-all duration-700" 
                    referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Target Audience */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-900">Our Impact Radius</h2>
            <p className="text-brand-600 max-w-2xl mx-auto font-medium">Serving the entire ecosystem of health-conscious consumption.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Health-Conscious Individuals', 
                desc: 'Providing high-quality alternatives for those looking to improve their nutritional baseline without sacrificing luxury.' 
              },
              { 
                title: 'Food Industry Partners', 
                desc: 'Consulting on clean-label formulations and the integration of novel functional ingredients in commercial production.' 
              },
              { 
                title: 'Retail Bakery Networks', 
                desc: 'Building a distribution model that brings laboratory-grade nutrition to local bakery storefronts.' 
              },
            ].map((audience, i) => (
              <div key={i} className="p-12 rounded-[3rem] bg-brand-100/50 border border-brand-100 flex flex-col items-center text-center space-y-6 hover:bg-brand-100 transition-colors">
                <div className="h-10 w-10 bg-brand-400 rounded-full flex items-center justify-center text-brand-900 font-bold">
                    0{i+1}
                </div>
                <h4 className="text-2xl font-serif font-bold text-brand-900 px-4">{audience.title}</h4>
                <p className="text-brand-600 font-medium leading-relaxed">{audience.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
