import React from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  Search, 
  MapPin, 
  Clock, 
  CheckCircle2, 
  FlaskConical, 
  Truck, 
  ChefHat,
  ChevronRight,
  ArrowRight,
  ClipboardList,
  Binary
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

// Mock orders for the user
const userOrders = [
  {
    id: 'NB-772-8492',
    date: '2026-04-18T14:30:00Z',
    status: 'synthesis', // synthesis, testing, dispensing, out-for-delivery, fulfilled
    total: 142.50,
    items: [
      { name: 'Quantum Almond Crisp', quantity: 2, price: 24.00 },
      { name: 'Neural Focus Brownie', quantity: 3, price: 18.00 },
    ],
    deliveryMethod: 'priority',
    trackingStep: 1
  },
  {
    id: 'NB-772-2105',
    date: '2026-03-25T09:15:00Z',
    status: 'fulfilled',
    total: 89.20,
    items: [
      { name: 'Bio-Active Oat Bar', quantity: 5, price: 15.00 },
    ],
    deliveryMethod: 'standard',
    trackingStep: 4
  }
];

const statusConfig = {
  synthesis: { label: 'In Synthesis', color: 'bg-blue-100 text-blue-700 border-blue-200', icon: ChefHat },
  testing: { label: 'Quality Testing', color: 'bg-purple-100 text-purple-700 border-purple-200', icon: FlaskConical },
  dispensing: { label: 'Dispensing', color: 'bg-amber-100 text-amber-700 border-amber-200', icon: Package },
  'out-for-delivery': { label: 'In Transit', color: 'bg-brand-100 text-brand-700 border-brand-200', icon: Truck },
  fulfilled: { label: 'Fulfilled', color: 'bg-green-100 text-green-700 border-green-200', icon: CheckCircle2 },
};

const trackingSteps = [
  { label: 'Requisition Authorized', icon: ClipboardList },
  { label: 'Laboratory Synthesis', icon: ChefHat },
  { label: 'Clinical Validation', icon: FlaskConical },
  { label: 'Dispensation Protocol', icon: Package },
  { label: 'Sector Delivery', icon: Truck },
];

export default function UserOrders() {
  return (
    <div className="min-h-screen bg-[#fafafa] py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-12 bg-brand-900 rounded-full" />
              <span className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-400">NutriBake Command</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black text-brand-900 leading-none">
              My <span className="text-brand-300 font-normal italic">Requisitions</span>
            </h1>
            <p className="text-brand-500 max-w-lg font-medium leading-relaxed">
              Monitor the molecular synthesis and clinical dispensation of your therapeutic treats in real-time.
            </p>
          </div>

          <div className="relative group min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-brand-400" />
            <Input 
              placeholder="Filter by Requisition ID..." 
              className="h-14 pl-12 rounded-2xl bg-white border-brand-200 shadow-soft focus:ring-brand-900/10 transition-all font-bold"
            />
          </div>
        </div>

        {/* Orders List */}
        <div className="space-y-10">
          {userOrders.map((order, idx) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="rounded-[3rem] border-brand-100 shadow-premium overflow-hidden bg-white hover:border-brand-300 transition-all group">
                <div className="p-8 md:p-12 space-y-10">
                  
                  {/* Order Top Info */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                      <div className="h-16 w-16 rounded-[1.5rem] bg-brand-900 text-brand-50 flex items-center justify-center shadow-lg shadow-brand-100">
                        <Binary className="h-7 w-7" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-serif font-black text-brand-900">{order.id}</h3>
                          <Badge className={cn("rounded-full font-black uppercase tracking-widest text-[9px] px-3 py-1", statusConfig[order.status as keyof typeof statusConfig].color)}>
                            {statusConfig[order.status as keyof typeof statusConfig].label}
                          </Badge>
                        </div>
                        <p className="text-xs font-bold text-brand-400 uppercase tracking-widest flex items-center gap-2">
                          <Clock className="h-3 w-3" /> Processed: {new Date(order.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-10">
                      <div className="text-right hidden sm:block">
                        <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Total Valuation</p>
                        <p className="text-2xl font-serif font-black text-brand-900">${order.total.toFixed(2)}</p>
                      </div>
                      <Button variant="outline" className="h-14 px-8 rounded-2xl border-brand-200 text-brand-900 font-black uppercase tracking-widest text-[10px] hover:bg-brand-50 transition-all">
                        Digital Invoice
                      </Button>
                    </div>
                  </div>

                  {/* Tracking Visualizer */}
                  <div className="relative pt-6 pb-2">
                    <div className="absolute top-[52px] left-8 right-8 h-[2px] bg-brand-50 z-0" />
                    <div 
                      className="absolute top-[52px] left-8 h-[2px] bg-brand-900 z-0 transition-all duration-1000" 
                      style={{ width: `${(order.trackingStep / (trackingSteps.length - 1)) * 100}%` }}
                    />
                    
                    <div className="flex justify-between relative z-10">
                      {trackingSteps.map((s, i) => {
                        const isCompleted = order.trackingStep >= i;
                        const isCurrent = order.trackingStep === i;
                        
                        return (
                          <div key={i} className="flex flex-col items-center gap-4 group/step">
                            <div className={cn(
                              "h-10 w-10 md:h-12 md:w-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
                              isCompleted ? "bg-brand-900 border-brand-900 text-brand-50 shadow-lg" : "bg-white border-brand-100 text-brand-200"
                            )}>
                              <s.icon className={cn("h-4 w-4 md:h-5 md:w-5", isCurrent && "animate-pulse")} />
                            </div>
                            <span className={cn(
                              "hidden lg:block text-[9px] font-black uppercase tracking-[0.2em] transition-colors",
                              isCompleted ? "text-brand-900" : "text-brand-300"
                            )}>
                              {s.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Order Details Accordion-style content */}
                  <div className="pt-6 border-t border-brand-50 grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-400">Requisition Manifest</h4>
                      <ScrollArea className="max-h-[150px] pr-4">
                        <div className="space-y-4">
                          {order.items.map((item, i) => (
                            <div key={i} className="flex justify-between items-center bg-brand-50/50 p-4 rounded-xl border border-brand-100/50">
                              <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-lg bg-white border border-brand-100 flex items-center justify-center">
                                  <Package className="h-5 w-5 text-brand-700" />
                                </div>
                                <span className="text-sm font-bold text-brand-900">{item.name}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[10px] font-black text-brand-400 uppercase tracking-widest mr-4">× {item.quantity} units</span>
                                <span className="text-sm font-black text-brand-900">${(item.price * item.quantity).toFixed(2)}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </ScrollArea>
                    </div>

                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-brand-400">Dispensation Parameters</h4>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="p-5 rounded-2xl bg-brand-50/50 border border-brand-100/50 space-y-2">
                          <MapPin className="h-4 w-4 text-brand-900" />
                          <p className="text-[9px] font-black uppercase tracking-widest text-brand-400">Geographic Sector</p>
                          <p className="text-xs font-bold text-brand-900 truncate">Metropolis Center, Sector 7</p>
                        </div>
                        <div className="p-5 rounded-2xl bg-brand-50/50 border border-brand-100/50 space-y-2">
                          <Truck className="h-4 w-4 text-brand-900" />
                          <p className="text-[9px] font-black uppercase tracking-widest text-brand-400">Logistics Protocol</p>
                          <p className="text-xs font-bold text-brand-900 uppercase tracking-tighter">
                            {order.deliveryMethod === 'priority' ? 'Cryogenic Flow' : 'Atmospheric Standard'}
                          </p>
                        </div>
                      </div>
                      <Button className="w-full h-14 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-brand-100 transition-all">
                        Contact Laboratory Support <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State / Call to Action */}
        <div className="pt-10 border-t border-brand-100 text-center space-y-8">
          <div className="max-w-md mx-auto space-y-4">
            <h3 className="text-2xl font-serif font-black text-brand-900">Initiate New Research?</h3>
            <p className="text-xs text-brand-500 font-medium leading-relaxed">
              Continue your therapeutic journey by browsing our latest batch of scientifically optimized formulations.
            </p>
          </div>
          <Link to="/products">
            <Button className="h-16 px-12 bg-white border-2 border-brand-900 text-brand-900 hover:bg-brand-900 hover:text-white rounded-[2rem] font-black uppercase tracking-widest text-[11px] shadow-premium transition-all">
              Explore Collection <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
