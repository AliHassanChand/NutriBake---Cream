import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Trash2, 
  ShoppingCart, 
  ArrowRight, 
  Sparkles,
  Info,
  ChevronLeft
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useFavorites } from '@/context/FavoritesContext';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

export default function Favorites() {
  const { favorites, clearFavorites } = useFavorites();
  const { addToCart } = useCart();

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen bg-brand-50 flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full text-center space-y-8"
        >
          <div className="relative inline-block">
            <div className="h-32 w-32 rounded-[2.5rem] bg-white shadow-soft flex items-center justify-center text-brand-200">
              <Heart className="h-16 w-16" />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-2 -right-2 h-10 w-10 rounded-2xl bg-brand-900 text-brand-50 flex items-center justify-center shadow-lg"
            >
              <Sparkles className="h-5 w-5" />
            </motion.div>
          </div>
          
          <div className="space-y-4">
            <h2 className="text-4xl font-serif font-black text-brand-900">Your Heart is Empty</h2>
            <p className="text-brand-500 font-medium leading-relaxed">
              Looks like you haven't discovered your soul-mate treatyet. Our laboratory has many formulations waiting for your authorization.
            </p>
          </div>

          <Link to="/products">
            <Button className="h-16 px-12 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-[2rem] font-black uppercase tracking-widest text-[11px] shadow-premium transition-all">
              Discover Formulations <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fafafa] py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-12 bg-red-500 rounded-full" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-400">Personal Archive</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black text-brand-900 leading-none">
              My <span className="text-red-500 font-normal italic">Favorites</span>
            </h1>
            <p className="text-brand-500 max-w-lg font-medium leading-relaxed">
              Your curated collection of molecularly optimized treats, saved for rapid requisition.
            </p>
          </div>

          <div className="flex gap-4">
            <Button 
                variant="outline" 
                onClick={clearFavorites}
                className="h-14 px-8 rounded-2xl border-brand-200 text-brand-400 font-black uppercase tracking-widest text-[10px] hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all"
            >
              <Trash2 className="mr-2 h-4 w-4" /> Purge Collection
            </Button>
            <Link to="/cart">
                <Button className="h-14 px-8 bg-brand-900 text-brand-50 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-premium">
                    View Lab Kit
                </Button>
            </Link>
          </div>
        </div>

        {/* Favorites Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence mode="popLayout">
            {favorites.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </div>

        {/* Discovery CTA */}
        <div className="pt-16 border-t border-brand-100">
            <Card className="rounded-[3rem] bg-brand-900 text-brand-50 shadow-premium overflow-hidden relative border-none">
                <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                    <Heart className="h-64 w-64 fill-current" />
                </div>
                <CardContent className="p-12 md:p-16 flex flex-col md:flex-row items-center gap-12 relative z-10 text-center md:text-left">
                    <div className="h-24 w-24 rounded-[2rem] bg-brand-400/20 flex items-center justify-center border border-white/10 shrink-0">
                        <Sparkles className="h-12 w-12 text-brand-300" />
                    </div>
                    <div className="flex-1 space-y-4">
                        <h3 className="text-3xl font-serif font-black">Want to broaden your research?</h3>
                        <p className="text-brand-300 font-medium max-w-xl">
                            Our research team continuously synthesizes new formulations. Explore the latest breakthrough treats and expand your personalized health protocol.
                        </p>
                    </div>
                    <Link to="/products">
                        <Button className="h-16 px-10 bg-brand-50 text-brand-900 hover:bg-white rounded-[2rem] font-black uppercase tracking-widest text-[11px] shadow-xl">
                            Explore New Formulations
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
