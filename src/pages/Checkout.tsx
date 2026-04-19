import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  CreditCard, 
  Truck, 
  MapPin, 
  ShieldCheck, 
  Package, 
  CheckCircle2,
  Clock,
  FlaskConical,
  Dna,
  Binary
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/context/CartContext';
import { cn } from '@/lib/utils';

type CheckoutStep = 'shipping' | 'delivery' | 'payment' | 'review' | 'success';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    deliveryMethod: 'standard',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const shippingCost = formData.deliveryMethod === 'priority' ? 15.00 : 5.99;
  const total = subtotal + shippingCost;

  const handleNext = () => {
    if (step === 'shipping') setStep('delivery');
    else if (step === 'delivery') setStep('payment');
    else if (step === 'payment') setStep('review');
    else if (step === 'review') {
      // Simulate processing
      setTimeout(() => {
        setStep('success');
        clearCart();
      }, 1500);
    }
  };

  const handleBack = () => {
    if (step === 'delivery') setStep('shipping');
    else if (step === 'payment') setStep('delivery');
    else if (step === 'review') setStep('payment');
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-brand-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full"
        >
          <Card className="rounded-[3rem] border-brand-200 shadow-premium overflow-hidden bg-white text-center p-12 space-y-8 relative">
            <div className="absolute top-0 left-0 w-full h-2 bg-brand-900" />
            
            <div className="flex justify-center">
              <div className="h-24 w-24 rounded-full bg-brand-900 text-brand-50 flex items-center justify-center shadow-xl shadow-brand-200">
                <CheckCircle2 className="h-12 w-12" />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-col items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-[0.4em] text-brand-400">Requisition Authorized</span>
                <h1 className="text-4xl font-serif font-black text-brand-900 leading-tight">Laboratory Protocol Executed</h1>
              </div>
              <p className="text-brand-500 font-medium leading-relaxed">
                Your therapeutic requisition <span className="text-brand-900 font-bold font-mono">#NB-772-{Math.floor(Math.random() * 9000) + 1000}</span> has been queued for immediate laboratory synthesis and clinical dispensation.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100 space-y-1">
                <Clock className="h-4 w-4 mx-auto text-brand-900" />
                <p className="text-[9px] font-black uppercase tracking-widest text-brand-400">Time to Synthesis</p>
                <p className="text-xs font-bold text-brand-900">12-24 Hours</p>
              </div>
              <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100 space-y-1">
                <Binary className="h-4 w-4 mx-auto text-brand-900" />
                <p className="text-[9px] font-black uppercase tracking-widest text-brand-400">Batch Integrity</p>
                <p className="text-xs font-bold text-brand-900">Verified</p>
              </div>
              <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100 space-y-1">
                <Truck className="h-4 w-4 mx-auto text-brand-900" />
                <p className="text-[9px] font-black uppercase tracking-widest text-brand-400">Track Portal</p>
                <p className="text-xs font-bold text-brand-900">Active</p>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-4">
              <Link to="/products">
                <Button className="w-full h-14 bg-brand-900 hover:bg-brand-800 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-lg shadow-brand-100 transition-all">
                  Initiate New Research Session
                </Button>
              </Link>
              <Link to="/orders">
                <Button variant="ghost" className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] text-brand-400 hover:bg-brand-50 transition-all">
                  Monitor Batch Progress
                </Button>
              </Link>
            </div>
          </Card>
        </motion.div>
      </div>
    );
  }

  const steps = [
    { id: 'shipping', label: 'Biological Destination', icon: MapPin },
    { id: 'delivery', label: 'Dispensation Method', icon: Truck },
    { id: 'payment', label: 'Financial Auth', icon: CreditCard },
    { id: 'review', label: 'Execution Check', icon: ShieldCheck },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left: Protocol Steps */}
        <div className="lg:col-span-8 space-y-10">
          
          <div className="flex flex-col gap-4">
            <Link to="/cart" className="inline-flex items-center gap-2 text-brand-400 hover:text-brand-900 font-bold transition-all text-xs uppercase tracking-widest group">
              <ChevronLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" /> Revisit Selection
            </Link>
            <h1 className="text-4xl md:text-5xl font-serif font-black text-brand-900 tracking-tight leading-none">
              Therapeutic Protocol <span className="text-brand-300 font-normal">Synthesis</span>
            </h1>
          </div>

          {/* Step Progress */}
          <div className="flex justify-between relative">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-brand-100 -translate-y-1/2 z-0" />
            {steps.map((s, i) => {
              const active = step === s.id;
              const completed = steps.findIndex(x => x.id === step) > i;
              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center gap-4">
                  <div className={cn(
                    "h-12 w-12 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 shadow-premium",
                    active ? "bg-brand-900 border-brand-900 text-brand-50 scale-110" : 
                    completed ? "bg-brand-100 border-brand-100 text-brand-900" :
                    "bg-white border-brand-100 text-brand-200"
                  )}>
                    <s.icon className="h-5 w-5" />
                  </div>
                  <span className={cn(
                    "hidden md:block text-[9px] font-black uppercase tracking-[0.3em] absolute -bottom-8 whitespace-nowrap",
                    active ? "text-brand-900" : "text-brand-300"
                  )}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="h-10 md:h-12" /> {/* Spacer for labels */}

          {/* Form Content */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-10"
          >
            {step === 'shipping' && (
              <Card className="rounded-[2.5rem] border-brand-200 shadow-premium overflow-hidden bg-white p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Primary Researcher First Name</Label>
                    <Input 
                      placeholder="e.g. Alexander" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.firstName}
                      onChange={e => setFormData({...formData, firstName: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Primary Researcher Last Name</Label>
                    <Input 
                      placeholder="e.g. Thorne" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.lastName}
                      onChange={e => setFormData({...formData, lastName: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Destination Requisition Email</Label>
                    <Input 
                      type="email" 
                      placeholder="researcher@lab.com" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.email}
                      onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                  </div>
                  <div className="md:col-span-2 space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Clinical Delivery Address</Label>
                    <Input 
                      placeholder="123 Research Laboratory Alpha" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Geographic Sector (City)</Label>
                    <Input 
                      placeholder="Metropolis" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.city}
                      onChange={e => setFormData({...formData, city: e.target.value})}
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Sector Code (Zip)</Label>
                    <Input 
                      placeholder="90210" 
                      className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 focus:ring-brand-900/10 focus:border-brand-900 transition-all font-bold"
                      value={formData.zipCode}
                      onChange={e => setFormData({...formData, zipCode: e.target.value})}
                    />
                  </div>
                </div>
              </Card>
            )}

            {step === 'delivery' && (
              <div className="space-y-6">
                {[
                  { id: 'standard', label: 'Atmospheric Stable Transport', price: '5.99', desc: 'Secure delivery in temperature-regulated containers. Estimated 3-5 lab days.', icon: Package },
                  { id: 'priority', label: 'Cold-Chain Cryogenic Logistics', price: '15.00', desc: 'Priority synthesis and delivery in cryogenic-stabilized housing. Estimated 24-48 lab hours.', icon: FlaskConical },
                ].map((method) => (
                  <label key={method.id} className="cursor-pointer">
                    <input 
                      type="radio" 
                      name="delivery" 
                      className="peer hidden" 
                      checked={formData.deliveryMethod === method.id}
                      onChange={() => setFormData({...formData, deliveryMethod: method.id})}
                    />
                    <Card className="rounded-[2rem] border-brand-100 p-8 flex items-center gap-6 transition-all peer-checked:border-brand-900 peer-checked:bg-white peer-checked:shadow-premium bg-white">
                      <div className={cn(
                        "h-14 w-14 rounded-2xl flex items-center justify-center transition-all",
                        formData.deliveryMethod === method.id ? "bg-brand-900 text-brand-50" : "bg-brand-50 text-brand-400"
                      )}>
                        <method.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex justify-between items-center">
                          <h3 className="text-lg font-black text-brand-900 tracking-tight">{method.label}</h3>
                          <span className="text-lg font-black text-brand-900">${method.price}</span>
                        </div>
                        <p className="text-xs text-brand-500 font-medium leading-relaxed">{method.desc}</p>
                      </div>
                    </Card>
                  </label>
                ))}
              </div>
            )}

            {step === 'payment' && (
              <Card className="rounded-[2.5rem] border-brand-200 shadow-premium overflow-hidden bg-white p-8 md:p-12 relative">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Binary className="h-40 w-40" />
                </div>
                <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-4 text-brand-900">
                    <ShieldCheck className="h-8 w-8" />
                    <div>
                      <h3 className="text-xl font-serif font-black">Financial Authorization Portal</h3>
                      <p className="text-[10px] uppercase font-black tracking-widest text-brand-400">256-bit Binary Encryption Active</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Authorized Reagent Card Number</Label>
                      <Input 
                        placeholder="•••• •••• •••• ••••" 
                        className="h-14 rounded-2xl font-mono text-lg font-bold bg-brand-50/50 border-brand-200 text-center tracking-widest"
                        value={formData.cardNumber}
                        onChange={e => setFormData({...formData, cardNumber: e.target.value})}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Bio-Expiry (MM/YY)</Label>
                        <Input 
                          placeholder="01/29" 
                          className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 text-center font-bold"
                          value={formData.expiry}
                          onChange={e => setFormData({...formData, expiry: e.target.value})}
                        />
                      </div>
                      <div className="space-y-3">
                        <Label className="text-[10px] font-black uppercase tracking-widest text-brand-400">Verification Code (CVV)</Label>
                        <Input 
                          placeholder="000" 
                          type="password"
                          className="h-14 rounded-2xl bg-brand-50/50 border-brand-200 text-center font-bold"
                          value={formData.cvv}
                          onChange={e => setFormData({...formData, cvv: e.target.value})}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {step === 'review' && (
              <Card className="rounded-[2.5rem] border-brand-200 shadow-premium overflow-hidden bg-white">
                <div className="p-8 md:p-12 space-y-10">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-brand-400">Protocol Review</span>
                    <h3 className="text-3xl font-serif font-black text-brand-900">Final Execution Parameter</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 shrink-0">
                          <MapPin className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Fulfillment Hub</p>
                          <p className="text-sm font-bold text-brand-900">{formData.firstName} {formData.lastName}</p>
                          <p className="text-sm text-brand-500">{formData.address}, {formData.city}, {formData.zipCode}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 shrink-0">
                          <Truck className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Logistics Protocol</p>
                          <p className="text-sm font-bold text-brand-900">{formData.deliveryMethod === 'priority' ? 'Cryogenic Logistics' : 'Atmospheric Transport'}</p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 shrink-0">
                          <CreditCard className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Authorized Access</p>
                          <p className="text-sm font-bold text-brand-900">•••• •••• •••• {formData.cardNumber.slice(-4) || 'XXXX'}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="h-10 w-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-900 shrink-0">
                          <Dna className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-brand-400">Batch Integrity</p>
                          <p className="text-sm font-bold text-brand-900">Molecular Verification Standard</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Navigation Controls */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-6 pt-10 border-t border-brand-100">
              <Button 
                variant="ghost" 
                onClick={handleBack}
                disabled={step === 'shipping'}
                className="h-16 px-10 rounded-2xl font-black uppercase tracking-widest text-[10px] text-brand-400 disabled:opacity-0 transition-all hover:bg-white"
              >
                Abort Protocol
              </Button>
              <Button 
                onClick={handleNext}
                className="w-full sm:w-[320px] h-16 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl font-black uppercase tracking-widest text-[11px] shadow-premium transition-all hover:scale-[1.03] active:scale-95 group"
              >
                {step === 'review' ? 'Execute Fulfillment Protocol' : 'Finalize Current Sector'} 
                <ChevronRight className={cn("ml-2 h-5 w-5 transition-transform", step !== 'review' && "group-hover:translate-x-1")} />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Right: Laboratory Manifest (Sidebar Recap) */}
        <div className="lg:col-span-4 sticky top-32">
          <Card className="rounded-[2.5rem] border-brand-900 bg-brand-900 text-brand-50 shadow-premium overflow-hidden">
            <div className="p-8 md:p-10 space-y-10">
              <div className="flex justify-between items-center">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-black uppercase tracking-widest text-brand-300">Section Alpha</span>
                  <h3 className="text-2xl font-serif font-black tracking-tight">Requisition Manifest</h3>
                </div>
                <div className="h-12 w-12 rounded-2xl bg-brand-400/20 flex items-center justify-center border border-white/10">
                  < flaskConical className="h-6 w-6 text-brand-300" />
                </div>
              </div>

              <ScrollArea className="max-h-[300px] -mx-4 px-4 pr-6">
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="h-16 w-16 rounded-xl overflow-hidden bg-white/10 shrink-0 border border-white/5 p-1 transition-transform group-hover:scale-105">
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="h-full w-full object-cover rounded-lg"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-white truncate font-serif">{item.name}</h4>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-[10px] text-brand-300 uppercase font-black"><span className="text-white">×</span> {item.quantity} units</span>
                          <span className="text-xs font-bold text-white">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>

              <Separator className="bg-white/10" />

              <div className="space-y-4">
                <div className="flex justify-between text-brand-400 font-black uppercase tracking-widest text-[10px]">
                  <span>Synthesis Subtotal</span>
                  <span className="text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-brand-400 font-black uppercase tracking-widest text-[10px]">
                  <span>Logistics Protocol</span>
                  <span className="text-white">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="pt-4 flex justify-between items-baseline">
                  <span className="text-lg font-serif font-black text-white">Full Requisition</span>
                  <span className="text-3xl font-serif font-black text-brand-300 tracking-tighter">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex gap-4 items-center">
                <div className="h-10 w-10 rounded-xl bg-brand-400/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="h-5 w-5 text-brand-300" />
                </div>
                <p className="text-[10px] text-brand-300 leading-relaxed font-medium">
                  Financial authorization is managed via <span className="text-white font-bold">NutriSecure Gateway</span>. All clinical data is binary-encypted.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Small fix for iconography lookup
function flaskConical(props: any) {
  return <FlaskConical {...props} />;
}
