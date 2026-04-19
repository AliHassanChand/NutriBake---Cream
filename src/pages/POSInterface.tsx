import { useState, useMemo } from 'react';
import { Label } from '@/components/ui/label';
import { 
  ShoppingCart, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Receipt, 
  CreditCard, 
  User, 
  CheckCircle2, 
  X, 
  Banknote, 
  Smartphone, 
  FileText,
  Printer,
  ArrowRight,
  Package
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { products } from '@/data/mockData';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';

interface CartItem {
  productId: string;
  quantity: number;
}

export default function POSInterface() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash' | 'digital'>('card');
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const categories = ['all', 'functional', 'clean-label', 'diabetic', 'high-protein', 'low-calorie'];

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.short_description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const product = products.find(p => p.id === item.productId);
      return acc + (product?.price || 0) * item.quantity;
    }, 0);
  }, [cart]);

  const tax = subtotal * 0.08;
  const total = subtotal + tax;

  const handleCheckout = () => {
    setIsSuccess(true);
  };

  const resetPOS = () => {
    setIsSuccess(false);
    setCart([]);
    setCustomerName('');
    setOrderNotes('');
    setPaymentMethod('card');
  };

  if (isSuccess) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full"
        >
          <Card className="border-brand-900/20 shadow-premium rounded-[3rem] overflow-hidden bg-white border-2">
            <div className="bg-brand-900 p-12 text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-brand-400/20 rounded-full blur-[100px] -mr-32 -mt-32 animate-pulse" />
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 12 }}
                className="h-28 w-28 bg-white rounded-full flex items-center justify-center mx-auto mb-8 shadow-premium relative z-10"
              >
                <CheckCircle2 className="h-14 w-14 text-brand-900" />
              </motion.div>
              <h2 className="text-3xl font-serif font-black text-white uppercase tracking-tight relative z-10">Formulation Executed</h2>
              <p className="text-brand-300 font-black uppercase tracking-[0.4em] text-[10px] mt-4 relative z-10">Transaction Confirmed | Protocol Alpha-9</p>
            </div>
            <CardContent className="p-10 space-y-10">
              <div className="p-8 rounded-[2rem] bg-brand-50 border-2 border-brand-100/50 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="space-y-1">
                    <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest">Biological Target</p>
                    <p className="text-xl font-serif font-black text-brand-900 italic uppercase">{customerName}</p>
                  </div>
                  <div className="text-right space-y-1">
                    <p className="text-[10px] font-black text-brand-400 uppercase tracking-widest">Entry Date</p>
                    <p className="text-xs font-black text-brand-900">{new Date().toLocaleDateString()}</p>
                  </div>
                </div>
                
                {orderNotes && (
                  <div className="p-6 rounded-2xl bg-white border-brand-100 border-2 space-y-2">
                    <p className="text-[9px] font-black text-brand-300 uppercase tracking-widest">Technical Directives</p>
                    <p className="text-sm text-brand-600 font-bold italic tracking-tight leading-relaxed">"{orderNotes}"</p>
                  </div>
                )}
                
                <div className="space-y-4">
                  <p className="text-[9px] font-black text-brand-400 uppercase tracking-widest border-b border-brand-100 pb-2">Component Analysis</p>
                  <div className="space-y-3">
                    {cart.map(item => {
                      const product = products.find(p => p.id === item.productId);
                      return (
                        <div key={item.productId} className="flex justify-between items-center text-[13px]">
                          <span className="text-brand-600 font-black uppercase tracking-tight">{item.quantity}x {product?.name}</span>
                          <span className="text-brand-900 font-black font-mono">${((product?.price || 0) * item.quantity).toFixed(2)}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-200">
                  <div className="flex justify-between items-end">
                    <span className="text-brand-400 font-black uppercase tracking-[0.4em] text-[10px]">Net Settlement Sum</span>
                    <span className="text-5xl font-serif font-black text-brand-900 tracking-tighter tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-5">
                <Button variant="outline" className="h-16 rounded-2xl border-brand-200 font-black text-brand-600 uppercase tracking-widest text-[11px] hover:bg-brand-50">
                  <Printer className="mr-3 h-5 w-5" /> Archive Hardcopy
                </Button>
                <Button onClick={resetPOS} className="h-16 bg-brand-900 text-brand-50 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-premium hover:bg-brand-800 transition-all">
                  Next Protocol <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full">
      {/* Floating Cart Trigger */}
      <div className="fixed top-28 right-10 z-[60]">
        <motion.div
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
        >
          <Button
            onClick={() => setIsCartOpen(!isCartOpen)}
            className={cn(
               "h-24 px-8 rounded-[2.5rem] shadow-premium flex items-center gap-6 transition-all duration-500 group border-2 border-white/50 backdrop-blur-xl",
               isCartOpen ? "bg-red-500 hover:bg-red-600 text-white border-red-400" : "bg-brand-900 hover:bg-brand-800 text-brand-50"
            )}
          >
            <div className="relative">
              <ShoppingCart className={cn("h-10 w-10 transition-transform duration-500", isCartOpen ? "rotate-180" : "group-hover:rotate-12")} />
              {totalItems > 0 && !isCartOpen && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-3 -right-3 h-8 w-8 bg-brand-400 text-brand-900 rounded-full flex items-center justify-center text-sm font-black border-2 border-brand-900 shadow-premium"
                >
                  {totalItems}
                </motion.div>
              )}
            </div>
            <div className="flex flex-col items-start pr-4">
              <span className="text-sm font-black uppercase tracking-[0.2em] opacity-60">
                {isCartOpen ? "Close View" : "Order View"}
              </span>
              <span className="text-xl font-serif font-black italic">
                {isCartOpen ? "Minimize" : totalItems > 0 ? `$${total.toFixed(2)}` : "Empty Cart"}
              </span>
            </div>
            {isCartOpen ? <X className="h-8 w-8" /> : (
               <div className="h-10 w-10 rounded-2xl bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-brand-900 transition-all">
                  <ArrowRight className="h-6 w-6" />
               </div>
            )}
          </Button>
        </motion.div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 w-full lg:h-[calc(100vh-140px)] min-h-[700px] lg:min-h-[900px] relative">
        {/* Product Selection - Expanded Area */}
        <div className="w-full min-w-0 flex flex-col gap-6 h-full">
          <div className="flex flex-col xl:flex-row gap-6 items-start xl:items-center shrink-0 pr-44"> 
            <div className="relative flex-1 w-full group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-6 w-6 text-brand-300 group-focus-within:text-brand-900 transition-colors" />
              <Input 
                placeholder="Query Formulation Repository..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-16 pl-16 rounded-2xl border-brand-200 bg-white shadow-soft text-lg font-black focus:ring-brand-900 border-2 transition-all"
              />
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 w-full xl:w-auto no-scrollbar shrink-0">
              {categories.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? 'default' : 'outline'}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    "h-12 px-8 rounded-xl font-black uppercase tracking-[0.3em] text-[10px] transition-all shrink-0",
                    activeCategory === cat 
                      ? "bg-brand-900 text-brand-50 shadow-premium border-brand-900 scale-105" 
                      : "border-brand-200 text-brand-400 bg-white hover:bg-brand-50 hover:text-brand-900 border-2"
                  )}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>

          <ScrollArea className="flex-1 bg-brand-50/20 rounded-[3rem] p-6 border-2 border-brand-100/40 shadow-inner">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 pb-20">
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ y: -8 }}
                  whileTap={{ scale: 0.98 }}
                  className="h-full"
                >
                  <Card 
                    className="h-full border border-transparent cursor-pointer transition-all hover:border-brand-900/30 hover:shadow-premium rounded-[2.5rem] overflow-hidden group bg-white flex flex-col shadow-soft"
                    onClick={() => addToCart(product.id)}
                  >
                    <div className="aspect-[5/4] relative overflow-hidden shrink-0 border-b border-brand-50">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="h-full w-full object-cover transition-all duration-1000 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-brand-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                         <div className="bg-white p-5 rounded-2xl shadow-premium transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                            <Plus className="h-8 w-8 text-brand-900" />
                         </div>
                      </div>
                      <div className="absolute top-6 left-6">
                        <Badge className="bg-brand-100 text-brand-900 text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1.5 border-none shadow-sm">
                          {product.category.replace('-', ' ')}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-8 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                         <h3 className="font-serif font-black text-brand-900 text-xl leading-tight group-hover:text-brand-700 transition-colors uppercase tracking-tight italic">{product.name}</h3>
                         <p className="text-[11px] text-brand-400 font-bold line-clamp-2 leading-relaxed tracking-tight opacity-70 uppercase tracking-tighter italic">{product.short_description}</p>
                      </div>
                      <div className="flex justify-between items-center pt-4 border-t border-brand-50">
                        <div className="space-y-0.5">
                          <span className="text-[9px] font-black uppercase tracking-[0.3em] text-brand-300">Valuation / Unit</span>
                          <p className="text-3xl font-serif font-black text-brand-900 tracking-tighter tabular-nums">${product.price.toFixed(2)}</p>
                        </div>
                        <div className="h-14 w-14 rounded-2xl bg-brand-50 flex items-center justify-center text-brand-400 group-hover:bg-brand-900 group-hover:text-brand-50 transition-all shadow-inner group-hover:shadow-premium group-hover:-rotate-12">
                          <Plus className="h-7 w-7" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Floating Cart Panel */}
        <AnimatePresence>
          {isCartOpen && (
            <>
              {/* Overlay / "Coverup" */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsCartOpen(false)}
                className="fixed inset-0 bg-brand-900/40 backdrop-blur-md z-[70]"
              />
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
                className="fixed top-12 right-4 md:right-8 w-[95vw] md:w-[500px] h-[96vh] z-[80] shadow-2xl pt-2"
              >
                <Card className="h-full border-brand-900/30 shadow-premium rounded-[2.5rem] flex flex-col overflow-hidden bg-white shrink-0 border-2">
                  <CardHeader className="bg-brand-900 px-8 py-5 shrink-0 relative overflow-hidden border-b border-white/10">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-brand-400/10 rounded-full blur-[100px] -mr-32 -mt-32 animate-pulse" />
                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex flex-col">
                        <CardTitle className="text-xl font-serif font-black text-white flex items-center gap-3">
                          <div className="p-2.5 bg-white/10 rounded-lg backdrop-blur-md">
                            <ShoppingCart className="h-5 w-5 text-brand-300" />
                          </div>
                          ACTIVE ORDER
                        </CardTitle>
                        <p className="text-[8px] text-brand-300/60 font-black uppercase tracking-[0.4em] mt-2 ml-10">Consolidated Formulation Queue</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          variant="outline"
                          onClick={() => setIsCartOpen(false)}
                          className="hidden sm:flex bg-white/5 border-white/10 text-white/50 hover:bg-white hover:text-brand-900 rounded-lg h-9 px-4 font-black text-[8px] tracking-widest uppercase transition-all"
                        >
                          Minimize
                        </Button>
                        <Button 
                          variant="ghost" 
                          size="icon" 
                          onClick={() => setIsCartOpen(false)}
                          className="h-9 w-9 rounded-full text-white/30 hover:bg-red-500 hover:text-white transition-all bg-white/5"
                        >
                          <X className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-1 p-0 min-h-0 overflow-hidden bg-white">
                    <ScrollArea className="h-full px-5 py-3 scroll-hide">
                      <div className="px-3 py-3 space-y-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between border-b border-brand-50 pb-2.5">
                            <div className="flex items-center gap-2.5">
                              <Package className="h-3.5 w-3.5 text-brand-400" />
                              <Label className="text-[9px] font-black uppercase tracking-[0.4em] text-brand-900/30">Ingredient Consolidation</Label>
                            </div>
                            <Badge className="bg-brand-50 text-brand-900 border-none font-black text-[8px] px-2.5 py-0.5">
                              {totalItems} SYSTEM UNITS
                            </Badge>
                          </div>
                
                <AnimatePresence mode="popLayout">
                  {cart.length > 0 ? (
                    <div className="space-y-4">
                      {cart.map((item) => {
                        const product = products.find(p => p.id === item.productId);
                        return (
                          <motion.div 
                            key={item.productId}
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="flex items-center gap-4 p-3.5 rounded-[2rem] bg-white border border-brand-50 shadow-soft group hover:border-brand-900 transition-all hover:shadow-premium relative overflow-hidden"
                          >
                            <div className="h-16 w-16 rounded-xl overflow-hidden shadow-sm shrink-0 border border-brand-50 relative">
                              <img src={product?.image} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                              <div className="absolute inset-0 bg-brand-900/10 mix-blend-overlay" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-0.5">
                                <p className="text-sm font-black text-brand-900 truncate tracking-tight uppercase font-serif italic">{product?.name}</p>
                                <Badge className="h-3.5 px-1 text-[7px] border-none bg-brand-50 text-brand-400 font-bold uppercase tracking-tighter shrink-0">{product?.category}</Badge>
                              </div>
                              <div className="flex items-center gap-2">
                                <p className="text-xs font-black text-brand-400 tracking-wider">${product?.price.toFixed(2)}</p>
                                <div className="h-0.5 w-0.5 rounded-full bg-brand-200" />
                                <p className="text-[8px] font-bold text-brand-200 uppercase tracking-widest">Base Rate</p>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-2">
                              <div className="flex items-center bg-brand-50/50 p-1 rounded-xl border border-brand-100 shadow-inner">
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-7 w-7 rounded-lg hover:bg-white text-brand-900 shadow-sm transition-all"
                                  onClick={(e) => { e.stopPropagation(); updateQuantity(item.productId, -1); }}
                                >
                                  <Minus className="h-2.5 w-2.5" />
                                </Button>
                                <span className="text-xs font-black w-6 text-center text-brand-900 font-mono">{item.quantity}</span>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  className="h-7 w-7 rounded-lg hover:bg-white text-brand-900 shadow-sm transition-all"
                                  onClick={(e) => { e.stopPropagation(); updateQuantity(item.productId, 1); }}
                                >
                                  <Plus className="h-2.5 w-2.5" />
                                </Button>
                              </div>
                              <p className="text-sm font-black text-brand-900 font-serif italic">${((product?.price || 0) * item.quantity).toFixed(2)}</p>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.productId)}
                              className="absolute top-1.5 right-1.5 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 text-brand-200 hover:text-red-500"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </motion.div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="py-20 flex flex-col items-center justify-center text-center space-y-8">
                      <div className="relative">
                        <div className="absolute inset-0 bg-brand-200/20 blur-3xl rounded-full" />
                        <div className="h-32 w-32 rounded-full bg-white border-2 border-dashed border-brand-200 flex items-center justify-center text-brand-200 relative z-10 animate-spin-slow">
                          <ShoppingCart className="h-16 w-16" />
                        </div>
                      </div>
                      <div className="space-y-3">
                        <p className="text-2xl font-serif font-black text-brand-900 uppercase tracking-tighter italic">Queue is Idle</p>
                        <p className="text-[10px] text-brand-400 font-black uppercase tracking-[0.3em] max-w-[240px] leading-loose mx-auto">Awaiting high-performance therapeutic ingredients to initiate formulation.</p>
                      </div>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Formulation Subject & Protocol Section */}
              <div className="pt-6 border-t border-brand-100 space-y-6 pb-6 mt-4">
                <div className="space-y-4">
                   <div className="flex items-center gap-2.5">
                      <div className="h-0.5 w-6 bg-brand-900 rounded-full" />
                      <Label className="text-[8px] font-black uppercase tracking-[0.4em] text-brand-900/40">Execution Parameters</Label>
                   </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-center px-1">
                        <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-400">Subject designation</Label>
                        <User className="h-3 w-3 text-brand-200" />
                      </div>
                      <Input 
                        placeholder="ID Designation..." 
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="h-10 px-4 rounded-xl border-brand-50 bg-brand-50/30 font-black text-brand-900 text-sm focus:ring-brand-900 border-2 transition-all focus:border-brand-900 placeholder:text-brand-200"
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between items-center px-1">
                        <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-400">Fiscal protocol</Label>
                        <CreditCard className="h-3 w-3 text-brand-200" />
                      </div>
                      <div className="flex gap-1.5">
                        {[
                          { id: 'card', icon: CreditCard, label: 'QUANTUM' },
                          { id: 'cash', icon: Banknote, label: 'LIQUID' },
                          { id: 'digital', icon: Smartphone, label: 'NEURAL' },
                        ].map((method) => (
                          <Button
                            key={method.id}
                            variant={paymentMethod === method.id ? 'default' : 'outline'}
                            onClick={() => setPaymentMethod(method.id as any)}
                            className={cn(
                              "flex-1 h-10 rounded-xl border transition-all flex flex-col gap-0.5 items-center justify-center",
                              paymentMethod === method.id 
                                ? "bg-brand-900 text-brand-50 shadow-md border-brand-900 z-10" 
                                : "bg-white text-brand-300 hover:bg-brand-50 border-brand-100"
                            )}
                          >
                            <method.icon className={cn("h-3 w-3", paymentMethod === method.id ? "text-brand-300" : "text-brand-200")} />
                            <span className="text-[6px] font-black tracking-widest">{method.label}</span>
                          </Button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <Label className="text-[8px] font-black uppercase tracking-[0.2em] text-brand-400">Biological constraints / directives</Label>
                    <FileText className="h-3 w-3 text-brand-200" />
                  </div>
                  <Textarea 
                    placeholder="Input technical directives..." 
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    className="min-h-[80px] px-4 py-3 rounded-xl border-brand-50 bg-brand-50/30 font-medium text-brand-900 border-2 transition-all focus:border-brand-900 text-[12px] placeholder:text-brand-200"
                  />
                </div>
                
                {/* Visual spacer to ensure scrolling behavior is perfect */}
                <div className="h-6" />
              </div>
            </div>
          </ScrollArea>
        </CardContent>

        <CardFooter className="flex-col px-10 py-6 bg-brand-50/40 border-t border-brand-100 space-y-6 shrink-0 relative z-20">
          <div className="w-full space-y-2.5">
            <div className="flex justify-between items-center opacity-70">
              <span className="text-brand-400 font-black uppercase tracking-[0.4em] text-[8px]">Consolidated Gross</span>
              <span className="text-brand-900 font-black text-sm font-mono tabular-nums">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center opacity-70">
              <span className="text-brand-400 font-black uppercase tracking-[0.4em] text-[8px]">Formulation Levy (08%)</span>
              <span className="text-brand-900 font-black text-sm font-mono tabular-nums">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-end pt-2">
              <div className="flex flex-col">
                <span className="text-[8px] font-black uppercase tracking-[0.5em] text-brand-900/40">NET EXECUTION VALUE</span>
                <div className="flex items-baseline gap-1 mt-0.5">
                   <span className="text-lg font-black text-brand-900/30 font-serif">$</span>
                   <span className="text-5xl font-serif font-black text-brand-900 tracking-tighter tabular-nums leading-none">
                     {Math.floor(total)}
                     <span className="text-xl opacity-30">.{(total % 1).toFixed(2).split('.')[1]}</span>
                   </span>
                </div>
              </div>
              <Button 
                disabled={cart.length === 0 || !customerName}
                onClick={handleCheckout}
                className={cn(
                   "h-14 px-8 rounded-xl text-sm font-serif font-black shadow-premium transition-all active:scale-95 group relative overflow-hidden shrink-0",
                   cart.length === 0 || !customerName ? "bg-brand-200 text-brand-50 border-transparent cursor-not-allowed" : "bg-brand-900 hover:bg-brand-800 text-brand-50"
                )}
              >
                <div className="relative z-10 flex items-center gap-2.5 uppercase tracking-widest">
                  INITIATE <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Button>
            </div>
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  </>
)}
</AnimatePresence>
      </div>
    </div>
  );
}
