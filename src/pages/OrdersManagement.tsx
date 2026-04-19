import { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Download,
  ShoppingBag,
  Clock,
  CheckCircle2,
  XCircle,
  Eye,
  Edit2,
  Settings,
  ChevronRight,
  MoreHorizontal,
  Calendar,
  DollarSign,
  Package
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription,
  DialogFooter,
  DialogTrigger
} from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { motion, AnimatePresence } from 'motion/react';

interface Order {
  id: string;
  customer: string;
  date: string;
  total: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  items: number;
  paymentMethod: string;
}

const mockOrders: Order[] = [
  { id: 'ORD-1001', customer: 'Jonathan Harker', date: '2023-11-20', total: 145.50, status: 'completed', items: 3, paymentMethod: 'Credit Card' },
  { id: 'ORD-1002', customer: 'Mina Murray', date: '2023-11-21', total: 82.00, status: 'processing', items: 1, paymentMethod: 'Apple Pay' },
  { id: 'ORD-1003', customer: 'Arthur Holmwood', date: '2023-11-21', total: 320.75, status: 'pending', items: 5, paymentMethod: 'Digital Wallet' },
  { id: 'ORD-1004', customer: 'Quincey Morris', date: '2023-11-22', total: 45.20, status: 'completed', items: 2, paymentMethod: 'Cash' },
  { id: 'ORD-1005', customer: 'Lucy Westenra', date: '2023-11-23', total: 95.00, status: 'cancelled', items: 4, paymentMethod: 'Credit Card' },
  { id: 'ORD-1006', customer: 'Abraham Van Helsing', date: '2023-11-24', total: 512.30, status: 'processing', items: 12, paymentMethod: 'Laboratory Credits' },
];

export default function OrdersManagement() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);

  const filteredOrders = useMemo(() => {
    return orders.filter(o => {
      const matchesSearch = 
        o.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        o.status.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || o.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    });
  }, [orders, searchQuery, statusFilter]);

  const handleUpdateOrder = (updatedOrder: Order) => {
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
    setEditingOrder(null);
  };

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    processing: 'bg-blue-100 text-blue-700 border-blue-200',
    completed: 'bg-green-100 text-green-700 border-green-200',
    cancelled: 'bg-red-100 text-red-700 border-red-200',
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-serif font-bold text-brand-900">Order Management</h1>
          <p className="text-brand-600 font-medium">Track and manage customer orders across all channels.</p>
        </div>
        <Button variant="outline" className="h-12 rounded-2xl border-brand-200 text-brand-700 hover:bg-brand-50 px-6">
          <Download className="mr-2 h-5 w-5" /> Export Orders
        </Button>
      </div>

      {/* Order Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Orders', value: '1,284', icon: ShoppingBag, color: 'bg-brand-100 text-brand-700' },
          { label: 'Pending', value: '12', icon: Clock, color: 'bg-yellow-100 text-yellow-700' },
          { label: 'Completed', value: '1,240', icon: CheckCircle2, color: 'bg-green-100 text-green-700' },
          { label: 'Cancelled', value: '32', icon: XCircle, color: 'bg-red-100 text-red-700' },
        ].map((stat, i) => (
          <Card key={i} className="border-brand-200 shadow-soft rounded-[2rem] overflow-hidden group hover:border-brand-400 transition-all">
            <CardContent className="p-8 flex items-center gap-6">
              <div className={cn("h-14 w-14 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110", stat.color)}>
                <stat.icon className="h-7 w-7" />
              </div>
              <div className="space-y-0.5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-brand-400">{stat.label}</p>
                <p className="text-2xl font-serif font-bold text-brand-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Orders Table */}
      <Card className="border-brand-200 shadow-premium rounded-[2.5rem] overflow-hidden bg-white">
        <CardHeader className="p-8 border-b border-brand-100">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div className="space-y-1">
              <CardTitle className="text-2xl font-serif font-bold text-brand-900">Order Fulfillment Dashboard</CardTitle>
              <CardDescription className="text-brand-500 font-medium">Real-time logistic management for clinical confectionery flows.</CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
              <div className="relative flex-1 w-full sm:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-300" />
                <Input 
                  placeholder="Order ID, Customer, or Status..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 h-14 rounded-2xl border-brand-200 bg-brand-50/30 focus:ring-brand-400 font-medium placeholder:text-brand-300"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-14 w-full sm:w-48 rounded-2xl border-brand-200 bg-brand-50/30 font-bold uppercase tracking-widest text-[10px] text-brand-700">
                  <SelectValue placeholder="All Status" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-brand-200">
                  <SelectItem value="all">All Channels</SelectItem>
                  <SelectItem value="pending">Pending Batch</SelectItem>
                  <SelectItem value="processing">Processing Lab</SelectItem>
                  <SelectItem value="completed">Complete Fulfillment</SelectItem>
                  <SelectItem value="cancelled">Cancelled Batch</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="min-w-[1100px]">
              <Table>
                <TableHeader className="bg-brand-50/50">
                  <TableRow className="hover:bg-transparent border-brand-100 h-16">
                    <TableHead className="w-16 pl-8"></TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Order Protocol ID</TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Client / Subject</TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Registry Date</TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Yield Units</TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Net Value</TableHead>
                    <TableHead className="text-brand-700 font-bold uppercase tracking-widest text-[10px]">Biological Status</TableHead>
                    <TableHead className="pr-8 text-right text-brand-700 font-bold uppercase tracking-widest text-[10px]">Protocols</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {filteredOrders.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={8} className="h-64 text-center">
                          <div className="flex flex-col items-center gap-2 text-brand-300">
                            <Search className="h-8 w-8 opacity-20" />
                            <p className="font-bold uppercase tracking-widest text-xs">No matching laboratory orders found</p>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredOrders.map((order) => (
                        <motion.tr 
                          key={order.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-brand-50/40 border-brand-100 transition-colors h-24 group cursor-pointer"
                        >
                          <TableCell className="pl-8">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button 
                                  variant="ghost" 
                                  size="icon" 
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setEditingOrder(order);
                                  }}
                                  className="h-10 w-10 rounded-xl text-brand-200 hover:text-brand-900 hover:bg-white hover:shadow-soft transition-all"
                                >
                                  <Settings className="h-5 w-5" />
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="sm:max-w-[500px] rounded-[2.5rem] border-brand-200 p-0 overflow-hidden bg-white shadow-2xl">
                                <DialogHeader className="p-10 bg-brand-900 text-brand-50 relative">
                                  <div className="absolute top-10 right-10 opacity-10">
                                    <Settings className="h-24 w-24" />
                                  </div>
                                  <div className="space-y-2 relative z-10">
                                    <DialogTitle className="text-3xl font-serif font-black tracking-tight">Order Oversight</DialogTitle>
                                    <DialogDescription className="text-brand-300 font-bold uppercase tracking-widest text-[10px]">
                                      ID: {order.id} • Protocol Management
                                    </DialogDescription>
                                  </div>
                                </DialogHeader>
                                <div className="p-10 space-y-8">
                                  <div className="space-y-4">
                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400">Subject Identity</Label>
                                    <Input 
                                      defaultValue={order.customer} 
                                      className="h-14 rounded-2xl border-brand-200 focus:ring-brand-900"
                                      id="edit-name" 
                                    />
                                  </div>
                                  <div className="space-y-4">
                                    <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400">Fulfillment Status</Label>
                                    <Select defaultValue={order.status}>
                                      <SelectTrigger className="h-14 rounded-2xl border-brand-200 font-bold uppercase tracking-widest text-[10px]">
                                        <SelectValue />
                                      </SelectTrigger>
                                      <SelectContent className="rounded-2xl border-brand-200">
                                        <SelectItem value="pending">Pending Batch</SelectItem>
                                        <SelectItem value="processing">In Production Lab</SelectItem>
                                        <SelectItem value="completed">Complete & Dispatched</SelectItem>
                                        <SelectItem value="cancelled">Quality Control Failure (Cancelled)</SelectItem>
                                      </SelectContent>
                                    </Select>
                                  </div>
                                  <div className="grid grid-cols-2 gap-4 pt-4">
                                    <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100 italic text-[11px] text-brand-600">
                                      Registered: {order.date}
                                    </div>
                                    <div className="p-4 rounded-2xl bg-brand-50 border border-brand-100 font-bold text-[11px] text-brand-900 text-right">
                                      Value: ${order.total.toFixed(2)}
                                    </div>
                                  </div>
                                </div>
                                <DialogFooter className="p-10 bg-brand-50 border-t border-brand-100 flex gap-4">
                                  <Button variant="ghost" className="h-14 px-8 rounded-2xl font-bold uppercase tracking-widest text-[10px] text-brand-400">Abort Changes</Button>
                                  <Button className="h-14 px-10 bg-brand-900 rounded-2xl text-brand-50 font-black uppercase tracking-widest text-[10px] shadow-premium hover:scale-105 transition-all">Synchronize Log</Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </TableCell>
                          <TableCell>
                            <span className="font-serif font-black text-brand-900 group-hover:text-brand-700 transition-colors">{order.id}</span>
                          </TableCell>
                          <TableCell>
                            <div className="flex flex-col">
                              <span className="font-black text-brand-900 tracking-tight">{order.customer}</span>
                              <span className="text-[10px] text-brand-400 font-bold uppercase tracking-widest">{order.paymentMethod}</span>
                            </div>
                          </TableCell>
                          <TableCell className="text-brand-600 font-medium text-sm">
                            <div className="flex items-center gap-2">
                              <Calendar className="h-4 w-4 text-brand-300" />
                              {order.date}
                            </div>
                          </TableCell>
                          <TableCell className="text-brand-600 font-bold text-sm">
                            <div className="flex items-center gap-2">
                              <Package className="h-4 w-4 text-brand-300" />
                              {order.items} <span className="text-[9px] uppercase font-black text-brand-400 ml-1">Laboratory Units</span>
                            </div>
                          </TableCell>
                          <TableCell className="font-serif font-black text-brand-900 text-lg">
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-4 w-4 text-brand-300" />
                              {order.total.toFixed(2)}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge className={cn(
                              "rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] border shadow-sm transition-all group-hover:scale-105",
                              statusColors[order.status]
                            )}>
                              {order.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="pr-8 text-right">
                             <div className="flex justify-end gap-2">
                                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl text-brand-200 hover:text-brand-900 hover:bg-brand-50 transition-all">
                                  <Eye className="h-5 w-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl text-brand-200 hover:text-brand-900 hover:bg-brand-50 transition-all">
                                  <MoreHorizontal className="h-5 w-5" />
                                </Button>
                             </div>
                          </TableCell>
                        </motion.tr>
                      ))
                    )}
                  </AnimatePresence>
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
