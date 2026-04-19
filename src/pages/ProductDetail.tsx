import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { products } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCart } from '@/context/CartContext';
import { 
  ShoppingCart, 
  ChevronRight, 
  FlaskConical, 
  ShieldCheck, 
  Leaf, 
  Zap,
  CheckCircle2,
  AlertTriangle,
  Scale,
  Check,
  Plus,
  Minus
} from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'ingredients' | 'benefits' | 'warnings'>('ingredients');
  
  const product = products.find(p => p.id === id);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const adjustQuantity = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-32 text-center">
        <h1 className="text-4xl font-serif font-bold text-brand-900">Product Not Found</h1>
        <Link to="/products" className="text-brand-700 font-bold mt-4 inline-block hover:underline">
          Back to Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-32">
      {/* 1. Top Section (Name, Image, Short Description) */}
      <section className="bg-brand-50/50 py-12 md:py-20">
          <div className="container mx-auto px-4 md:px-6">
            <nav className="flex items-center gap-2 text-sm font-medium text-brand-500 mb-8">
              <Link to="/products" className="hover:text-brand-900 transition-colors">Products</Link>
              <ChevronRight className="h-4 w-4" />
              <span className="text-brand-900 font-bold">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                className="aspect-square overflow-hidden rounded-[3rem] shadow-premium bg-white p-4"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="h-full w-full object-cover rounded-[2.5rem]"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <Badge className="bg-brand-900 text-brand-50 px-4 py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px]">
                    {product.category.replace('-', ' ')}
                  </Badge>
                  <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-900 leading-tight">
                    {product.name}
                  </h1>
                  <p className="text-xl text-brand-600 leading-relaxed font-medium font-serif max-w-lg">
                    {product.short_description}
                  </p>
                </div>

                <div className="flex items-center gap-6">
                    <span className="text-4xl font-serif font-bold text-brand-900">${product.price.toFixed(2)}</span>
                    <Badge variant="outline" className="border-brand-200 text-brand-500 font-bold px-4 py-2 rounded-xl">
                        Lab Validated Stock
                    </Badge>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-brand-200">
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => adjustQuantity(-1)}
                      className="h-12 w-12 rounded-xl text-brand-600 hover:bg-brand-50"
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-8 text-center text-xl font-bold text-brand-900">{quantity}</span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      onClick={() => adjustQuantity(1)}
                      className="h-12 w-12 rounded-xl text-brand-600 hover:bg-brand-50"
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <Button 
                    onClick={handleAddToCart}
                    className={`h-16 px-10 rounded-2xl text-lg font-bold shadow-xl flex-1 transition-all active:scale-[0.98] ${
                      added 
                        ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                        : 'bg-brand-900 hover:bg-brand-800 text-brand-50'
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {added ? (
                        <motion.span 
                          key="check" 
                          initial={{ opacity: 0, y: 10 }} 
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center"
                        >
                          <Check className="mr-2 h-6 w-6" /> Formulation Added
                        </motion.span>
                      ) : (
                        <motion.span 
                          key="cart" 
                          initial={{ opacity: 0, y: 10 }} 
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center"
                        >
                          <ShoppingCart className="mr-2 h-6 w-6" /> Add to Formulation
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </div>
              </motion.div>
            </div>
          </div>
      </section>

      <div className="container mx-auto px-4 md:px-6 mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-8 space-y-16">
            
            {/* 2. Full Description */}
            <section className="space-y-6">
              <h2 className="text-3xl font-serif font-bold text-brand-900 border-l-4 border-brand-400 pl-6">Clinical Characterization</h2>
              <div className="text-lg text-brand-600 leading-relaxed font-medium space-y-6">
                <p>{product.full_description}</p>
              </div>
            </section>

            {/* 4. Product Attributes (Structured Specs) */}
            <section className="space-y-8">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-400">Technical Data Sheet</span>
                <h2 className="text-4xl font-serif font-black text-brand-900">Product Attributes</h2>
              </div>
              
              <div className="bg-white rounded-[2.5rem] border border-brand-100 shadow-premium overflow-hidden">
                <div className="flex border-b border-brand-50 p-2 overflow-x-auto scroller-hide">
                  {[
                    { id: 'ingredients', label: 'Molecular Composition', icon: FlaskConical },
                    { id: 'benefits', label: 'Functional Advantanges', icon: Zap },
                    { id: 'warnings', label: 'Clinical Alerts', icon: AlertTriangle },
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={cn(
                        "flex items-center gap-2 px-8 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap",
                        (activeTab === tab.id) 
                          ? "bg-brand-900 text-brand-50 shadow-lg" 
                          : "text-brand-400 hover:text-brand-900 hover:bg-brand-50"
                      )}
                    >
                      <tab.icon className="h-4 w-4" /> {tab.label}
                    </button>
                  ))}
                </div>

                <div className="p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="min-h-[200px]"
                    >
                      {activeTab === 'ingredients' && (
                        <div className="space-y-8">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {product.ingredients.map((ing, i) => (
                              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-brand-50/50 border border-brand-100 group hover:border-brand-900 transition-all">
                                <span className="text-sm font-bold text-brand-900">{ing}</span>
                                <span className="text-[10px] font-black text-brand-400 uppercase tracking-widest leading-none">Verified Batch</span>
                              </div>
                            ))}
                          </div>
                          <p className="text-xs text-brand-400 italic">
                            All components are sourced from ISO-certified clinical laboratories and undergo rigorous purity testing.
                          </p>
                        </div>
                      )}

                      {activeTab === 'benefits' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                           {product.benefits.map((benefit, i) => (
                            <div key={i} className="flex gap-5 p-6 rounded-2xl bg-white border border-brand-100 shadow-soft group hover:shadow-premium transition-all">
                              <div className="h-12 w-12 shrink-0 rounded-xl bg-brand-900 text-brand-50 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                                <CheckCircle2 className="h-6 w-6" />
                              </div>
                              <div className="space-y-1">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-400 leading-none">Verified Advantage</h4>
                                <p className="font-bold text-brand-900 text-lg leading-snug">{benefit}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {activeTab === 'warnings' && (
                        <div className="space-y-8">
                           <div className="p-8 rounded-[2.5rem] bg-orange-50 border border-orange-100 flex gap-6 items-start">
                            <div className="h-14 w-14 shrink-0 bg-orange-200 rounded-2xl flex items-center justify-center text-orange-700 shadow-xl shadow-orange-100">
                              <AlertTriangle className="h-7 w-7" />
                            </div>
                            <div className="space-y-4">
                              <div className="flex flex-col gap-1">
                                <h4 className="text-xl font-serif font-black text-orange-900 leading-none">Allergen & Clinical Alerts</h4>
                                <p className="text-[10px] font-black uppercase tracking-widest text-orange-700 opacity-60">Critical Bio-Safety Data</p>
                              </div>
                              <div className="flex flex-wrap gap-3">
                                  {product.warnings.map((warning, i) => (
                                      <Badge key={i} className="bg-orange-200/50 text-orange-900 border-orange-200 rounded-full px-4 py-1.5 font-black uppercase text-[10px] tracking-widest">
                                        {warning}
                                      </Badge>
                                  ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-xs text-orange-700/60 font-medium italic">
                            Please consult with your secondary healthcare researcher if you have undocumented sensitivity-reactivity profiles.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </section>
          </div>

          <aside className="lg:col-span-4 space-y-10">
            {/* 3. Nutrition Section (Per 100g) */}
            <Card className="border-brand-200 rounded-[3rem] overflow-hidden shadow-premium">
              <div className="bg-brand-900 p-8 text-center space-y-2">
                <Scale className="h-8 w-8 text-brand-400 mx-auto" />
                <h3 className="text-white font-serif font-bold text-2xl">Nutrition Profile</h3>
                <p className="text-brand-300 font-bold uppercase tracking-widest text-[10px]">Analysis Per 100g</p>
              </div>
              <CardContent className="p-10 space-y-8">
                {[
                  { label: 'Calories', val: product.nutrition.calories, unit: 'kcal', icon: Zap, color: 'text-orange-500', bg: 'bg-orange-50' },
                  { label: 'Protein', val: product.nutrition.protein, unit: 'g', icon: ShieldCheck, color: 'text-blue-500', bg: 'bg-blue-50' },
                  { label: 'Carbs', val: product.nutrition.carbs, unit: 'g', icon: Leaf, color: 'text-green-500', bg: 'bg-green-50' },
                  { label: 'Fats', val: product.nutrition.fat, unit: 'g', icon: CheckCircle2, color: 'text-purple-500', bg: 'bg-purple-50' },
                ].map((stat, i) => (
                  <div key={i} className="flex items-center justify-between group">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform group-hover:scale-110`}>
                        <stat.icon className="h-6 w-6" />
                      </div>
                      <span className="font-bold text-brand-900">{stat.label}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-serif font-bold text-brand-900">{stat.val}</span>
                      <span className="text-xs text-brand-400 ml-1 font-bold">{stat.unit}</span>
                    </div>
                  </div>
                ))}
                
                <Separator className="bg-brand-100" />
                
                <div className="flex items-center justify-between text-brand-400 font-bold uppercase tracking-widest text-[10px]">
                    <span>Glycemic Impact:</span>
                    <span className="text-brand-900">Low-Moderate</span>
                </div>
              </CardContent>
            </Card>

            {/* 6. Labels / Tags */}
            <div className="space-y-6">
                <h3 className="text-sm font-bold uppercase tracking-widest text-brand-400">System Labels</h3>
                <div className="flex flex-wrap gap-2">
                    {product.tags.map((tag, i) => (
                        <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full border border-brand-200 bg-white shadow-soft">
                            <div className="h-2 w-2 rounded-full bg-brand-400" />
                            <span className="text-xs font-bold text-brand-900 uppercase tracking-widest">{tag}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Disclaimer */}
            <div className="p-8 rounded-[2rem] border border-brand-100 bg-brand-50/50">
               <p className="text-[10px] text-brand-400 uppercase font-black leading-relaxed text-center italic">
                “This product is not intended to diagnose, treat, cure, or prevent any disease.”
               </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
