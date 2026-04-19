import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Database, 
  Users, 
  FlaskConical, 
  BarChart3, 
  Settings,
  LogOut,
  ChevronRight,
  ChefHat,
  FileText,
  Menu,
  Plus
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const menuItems = [
  { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
  { icon: Package, label: 'Products', path: '/dashboard/products' },
  { icon: FileText, label: 'Recipes', path: '/dashboard/recipes' },
  { icon: ShoppingCart, label: 'Orders', path: '/dashboard/orders' },
  { icon: Database, label: 'Inventory', path: '/dashboard/inventory' },
  { icon: Users, label: 'Staff', path: '/dashboard/staff' },
  { icon: FlaskConical, label: 'Nutrition Lab', path: '/dashboard/lab' },
  { icon: ChefHat, label: 'Kitchen Workflow', path: '/dashboard/kitchen' },
  { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics' },
];

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const location = useLocation();

  const [isCollapsed, setIsCollapsed] = React.useState(true);

  const sidebarTransition = { duration: 0.5, ease: [0.4, 0, 0.2, 1] };
  const COLLAPSED_WIDTH = 80;
  const EXPANDED_WIDTH = 320;

  return (
    <div className="flex h-screen w-full bg-brand-100/50 overflow-hidden relative">
      {/* Sidebar - Desktop Spacer (Push behavior) */}
      <motion.div 
        initial={false}
        animate={{ width: isCollapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH }}
        transition={sidebarTransition}
        className="hidden md:block shrink-0 border-r border-brand-200 bg-white" 
      />
      
      <motion.aside 
        initial={false}
        animate={{ 
          width: isCollapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
        }}
        transition={sidebarTransition}
        className={cn(
          "hidden md:flex flex-col border-r border-brand-200 bg-white shadow-premium fixed inset-y-0 left-0 z-50 h-full overflow-hidden",
          !isCollapsed && "shadow-2xl"
        )}
      >
        <div className={cn(
          "flex h-24 items-center border-b border-brand-100 transition-all duration-300",
          isCollapsed ? "justify-center" : "px-8"
        )}>
          <Link to="/" className="flex items-center gap-4 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-900 text-brand-50 transition-all group-hover:rotate-12 group-hover:scale-110 shrink-0 shadow-premium">
              <span className="text-2xl font-black">N</span>
            </div>
            <AnimatePresence mode="wait">
              {!isCollapsed && (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex flex-col"
                >
                  <span className="text-xl font-serif font-black tracking-tight text-brand-900 leading-none">NutriBake</span>
                  <span className="text-[10px] uppercase tracking-[0.3em] text-brand-500 font-black mt-1">Laboratory</span>
                </motion.div>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Collapse Toggle */}
        <Button 
          variant="outline"
          size="icon"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className={cn(
            "absolute -right-5 top-10 h-10 w-10 rounded-full border-2 border-brand-200 bg-white shadow-xl z-50 hover:bg-brand-50 hover:border-brand-900 transition-all",
            !isCollapsed && "right-4 border-brand-900 bg-brand-900 text-white hover:bg-brand-800"
          )}
        >
          <motion.div
            animate={{ rotate: isCollapsed ? 0 : 180 }}
            transition={sidebarTransition}
          >
            <ChevronRight className="h-5 w-5" />
          </motion.div>
        </Button>
        
        <ScrollArea className="flex-1 py-10">
          <div className="space-y-4 px-3">
            <span className={cn(
              "text-[10px] uppercase tracking-[0.5em] text-brand-400 font-black mb-6 block transition-all",
              isCollapsed ? "text-center" : "px-5"
            )}>
              {isCollapsed ? "M" : "Operations"}
            </span>
            <div className="space-y-2">
              {menuItems.map((item) => (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start rounded-[1.5rem] transition-all duration-300 h-16 group relative overflow-hidden",
                      isCollapsed ? "px-0 justify-center" : "px-5 gap-5",
                      location.pathname === item.path 
                        ? "bg-brand-900 text-brand-50 shadow-premium" 
                        : "text-brand-600 hover:bg-brand-50 hover:text-brand-900"
                    )}
                  >
                    <item.icon className={cn("h-7 w-7 transition-all shrink-0", 
                      location.pathname === item.path ? "scale-110 text-brand-50" : "group-hover:scale-110 text-brand-400 group-hover:text-brand-900 text-center"
                    )} />
                    <AnimatePresence>
                      {!isCollapsed && (
                        <motion.span 
                          initial={{ opacity: 0, x: -10, width: 0 }}
                          animate={{ opacity: 1, x: 0, width: "auto" }}
                          exit={{ opacity: 0, x: -10, width: 0 }}
                          className="font-black text-[13px] tracking-widest uppercase truncate ml-2"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {location.pathname === item.path && !isCollapsed && (
                      <motion.div layoutId="active-pill" className="ml-auto h-2 w-2 rounded-full bg-brand-400 shadow-[0_0_10px_rgba(var(--brand-400),0.5)]" />
                    )}
                    {isCollapsed && location.pathname === item.path && (
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-brand-900 rounded-l-full shadow-premium" />
                    )}
                  </Button>
                </Link>
              ))}
            </div>
          </div>

          <AnimatePresence>
            {!isCollapsed && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="mt-16 space-y-6 px-8"
              >
                <span className="text-[10px] uppercase tracking-[0.4em] text-brand-400 font-black block">Analytics Protocol</span>
                <div className="p-6 rounded-[2.5rem] bg-brand-50 border-2 border-brand-100/50 space-y-4 shadow-inner text-center">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span className="text-brand-500">Stability Index</span>
                    <span className="text-brand-900">92%</span>
                  </div>
                  <div className="h-2 w-full bg-brand-200 rounded-full overflow-hidden border border-brand-100">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '92%' }}
                      className="h-full bg-brand-900"
                    />
                  </div>
                  <p className="text-[10px] text-brand-400 font-bold leading-relaxed uppercase tracking-tighter">
                    Laboratory integrity verified by <span className="text-brand-900">Quantum Protocol</span>.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </ScrollArea>
        
        <div className={cn("p-6 border-t-2 border-brand-50 transition-all", isCollapsed ? "p-3 px-4 text-center" : "bg-brand-50/30")}>
          <div className={cn(
            "flex items-center rounded-3xl bg-white border-2 border-brand-100 shadow-soft transition-all",
            isCollapsed ? "p-1 justify-center aspect-square" : "mb-6 gap-4 px-4 py-4"
          )}>
            <div className={cn(
              "rounded-2xl bg-brand-900 text-brand-50 flex items-center justify-center font-black shrink-0 shadow-md",
              isCollapsed ? "h-11 w-11 text-xs" : "h-12 w-12 text-lg"
            )}>
              AA
            </div>
            <AnimatePresence>
              {!isCollapsed && (
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex flex-col truncate"
                >
                  <span className="text-sm font-black text-brand-900 truncate uppercase tracking-tight">Admin Alice</span>
                  <span className="text-[10px] text-brand-400 uppercase font-black tracking-widest truncate">System Overseer</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <Button 
            variant="ghost" 
            className={cn(
              "w-full justify-start text-red-600 hover:bg-red-50 hover:text-red-700 rounded-2xl h-14 transition-all group",
              isCollapsed ? "px-0 justify-center" : "px-5 gap-5"
            )}
          >
            <LogOut className="h-6 w-6 shrink-0 group-hover:scale-110 transition-transform" />
            <AnimatePresence>
              {!isCollapsed && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="font-black text-xs uppercase tracking-widest"
                >
                  Terminate Session
                </motion.span>
              )}
            </AnimatePresence>
          </Button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-0 overflow-hidden relative">
        {!isCollapsed && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="hidden md:block absolute inset-0 bg-brand-900/10 backdrop-blur-[2px] z-40"
            onClick={() => setIsCollapsed(true)}
          />
        )}
        <header className="h-20 md:h-24 border-b border-brand-200 bg-white/80 backdrop-blur-md px-4 md:px-10 flex items-center justify-between shadow-soft z-10 shrink-0">
          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden h-11 w-11 rounded-2xl text-brand-700">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-80 bg-white border-r-brand-200">
                <div className="flex flex-col h-full">
                  <div className="flex h-24 items-center px-10 border-b border-brand-100 bg-brand-900">
                    <Link to="/" className="flex items-center gap-4 group">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-brand-900 transition-transform group-hover:rotate-12 shadow-premium">
                        <span className="text-2xl font-black">N</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xl font-serif font-black tracking-tight text-white leading-none">NutriBake</span>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-brand-300 font-black mt-1">Laboratory</span>
                      </div>
                    </Link>
                  </div>
                  <ScrollArea className="flex-1 py-10">
                    <div className="space-y-4 px-6">
                      <span className="text-[10px] uppercase tracking-[0.5em] text-brand-400 font-black mb-6 block px-4">
                        Operations Menu
                      </span>
                      <div className="space-y-2">
                        {menuItems.map((item) => (
                          <Link key={item.path} to={item.path}>
                            <Button
                              variant="ghost"
                              className={cn(
                                "w-full justify-start gap-5 h-16 rounded-[1.5rem] transition-all duration-300 px-5 group relative",
                                location.pathname === item.path 
                                  ? "bg-brand-900 text-brand-50 shadow-premium" 
                                  : "text-brand-600 hover:bg-brand-50 hover:text-brand-900"
                              )}
                            >
                              <item.icon className={cn("h-6 w-6 transition-all shrink-0", 
                                location.pathname === item.path ? "scale-110 text-brand-50" : "text-brand-400 group-hover:text-brand-900"
                              )} />
                              <span className="font-black text-[13px] tracking-widest uppercase truncate">{item.label}</span>
                              {location.pathname === item.path && (
                                <motion.div layoutId="mobile-pill" className="ml-auto h-2 w-2 rounded-full bg-brand-400" />
                              )}
                            </Button>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </ScrollArea>
                  <div className="p-8 border-t border-brand-100 bg-brand-50/50">
                    <Button variant="ghost" className="w-full justify-start gap-5 text-red-600 hover:bg-red-50 hover:text-red-700 rounded-2xl h-14 font-black text-xs uppercase tracking-widest px-5">
                      <LogOut className="h-6 w-6" />
                      Terminate Session
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
            <div className="flex flex-col">
              <span className="hidden md:block text-[10px] uppercase tracking-[0.2em] text-brand-400 font-bold">Therapeutic Nutrition & Confectionery Management System</span>
              <h2 className="text-xl md:text-2xl font-serif font-bold text-brand-900">
                {menuItems.find(item => item.path === location.pathname)?.label || 'Overview'}
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <Button variant="outline" size="icon" className="hidden sm:flex h-11 w-11 md:h-12 md:w-12 rounded-2xl border-brand-200 text-brand-600 hover:bg-brand-50 transition-all">
              <Settings className="h-5 w-5" />
            </Button>
            <div className="hidden sm:block h-8 w-px bg-brand-200 mx-1 md:mx-2" />
            <Link to="/dashboard/pos">
              <Button className="h-11 md:h-12 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl px-4 md:px-8 font-bold shadow-premium transition-all hover:scale-105 active:scale-95 text-sm md:text-base">
                <span className="hidden sm:inline">Create New Order</span>
                <Plus className="sm:hidden h-5 w-5" />
              </Button>
            </Link>
          </div>
        </header>
        
        <div className="flex-1 min-h-0 overflow-hidden">
          <ScrollArea className="h-full w-full">
            <div className="p-4 md:p-10 mx-auto w-full">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {children}
              </motion.div>
            </div>
          </ScrollArea>
        </div>
      </main>
    </div>
  );
}
