import React, { useState, useMemo, FormEvent } from 'react';
import { 
  Search, 
  Plus, 
  Filter, 
  AlertTriangle, 
  MoreVertical,
  Download,
  Database,
  CheckCircle2,
  Calendar,
  Truck,
  Trash2,
  Edit2,
  FlaskConical,
  Package,
  History,
  Info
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
import { ingredients as initialIngredients } from '@/data/mockData';
import { Progress } from '@/components/ui/progress';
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
import { 
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Ingredient } from '@/types';
import { motion, AnimatePresence } from 'motion/react';

export default function InventoryManagement() {
  const [ingredients, setIngredients] = useState<Ingredient[]>(initialIngredients);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editingIngredient, setEditingIngredient] = useState<Ingredient | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const filteredIngredients = useMemo(() => {
    return ingredients.filter(ing => {
      const matchesSearch = ing.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           ing.batchId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || ing.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [ingredients, searchQuery, categoryFilter]);

  const handleDelete = (id: string) => {
    setIngredients(prev => prev.filter(ing => ing.id !== id));
  };

  const handleUpdate = (updated: Ingredient) => {
    setIngredients(prev => prev.map(ing => ing.id === updated.id ? updated : ing));
    setEditingIngredient(null);
  };

  const handleAdd = (newIng: Omit<Ingredient, 'id'>) => {
    const id = `i${Math.floor(Math.random() * 1000)}`;
    setIngredients(prev => [...prev, { ...newIng, id }]);
    setIsAddOpen(false);
  };

  const handleExport = () => {
    const headers = ["ID", "Name", "Category", "Stock", "Unit", "Min Stock", "Expiry Date", "Batch ID", "Supplier"];
    const csvContent = [
      headers.join(","),
      ...ingredients.map(ing => [
        ing.id,
        `"${ing.name}"`,
        ing.category,
        ing.stock,
        ing.unit,
        ing.minStock,
        ing.expiryDate,
        ing.batchId,
        `"${ing.supplier}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `nutribake_inventory_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getExpiryStatus = (dateStr: string) => {
    const expiry = new Date(dateStr);
    const now = new Date();
    const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return { label: 'Expired', color: 'bg-red-500 text-white border-red-600' };
    if (diffDays < 30) return { label: 'Expiring Soon', color: 'bg-orange-100 text-orange-700 border-orange-200' };
    return { label: 'Stable', color: 'bg-green-100 text-green-700 border-green-200' };
  };

  const categoryIcons = {
    reagent: FlaskConical,
    base: Package,
    sweetener: Database,
    stabilizer: History,
    flavor: Info,
    clinical: AlertTriangle
  };

  return (
    <div className="space-y-10 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-serif font-black text-brand-900 tracking-tight">Clinical Inventory Catalog</h1>
          <p className="text-brand-600 font-medium">Precision tracking for high-performance therapeutic confectionery reagents.</p>
        </div>
        <div className="flex shrink-0 gap-3 w-full md:w-auto">
          <Button 
            variant="outline" 
            onClick={handleExport}
            className="flex-1 md:flex-none h-14 rounded-2xl border-brand-200 text-brand-700 hover:bg-brand-50 px-8 font-black uppercase tracking-widest text-[10px] shadow-sm"
          >
            <Download className="mr-3 h-5 w-5 opacity-40" /> Export Catalog
          </Button>
          
          <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
            <DialogTrigger asChild>
              <Button className="flex-1 md:flex-none h-14 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl px-10 shadow-premium transition-all hover:scale-105 active:scale-95 font-black uppercase tracking-widest text-[10px]">
                <Plus className="mr-3 h-5 w-5" /> Enroll Reagent
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[700px] rounded-[3rem] p-0 overflow-hidden bg-white border-brand-200 shadow-2xl">
              <IngredientForm 
                onSubmit={handleAdd} 
                onClose={() => setIsAddOpen(false)}
                title="Enroll New Biological Reagent" 
                subtitle="Initialize registry for a new therapeutic structured ingredient." 
              />
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Real-time Inventory Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Registry Size', value: ingredients.length, icon: Database, color: 'bg-brand-900 text-brand-50 shadow-premium', sub: 'Total Unique SKU' },
          { label: 'Critical Alerts', value: ingredients.filter(i => i.stock <= i.minStock).length, icon: AlertTriangle, color: 'bg-red-500 text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]', sub: 'Depleted Stock' },
          { label: 'Stability Index', value: '98.2%', icon: CheckCircle2, color: 'bg-green-500 text-white shadow-[0_0_20px_rgba(34,197,94,0.3)]', sub: 'Batches Active' },
          { label: 'Global Supply', value: '14', icon: Truck, color: 'bg-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.3)]', sub: 'Vetted Suppliers' },
        ].map((stat, i) => (
          <Card key={i} className="border-brand-200 shadow-soft rounded-[2.5rem] overflow-hidden group hover:border-brand-400 transition-all bg-white">
            <CardContent className="p-8 flex items-center gap-6">
              <div className={cn("h-16 w-16 rounded-2xl flex items-center justify-center transition-transform group-hover:rotate-6 group-hover:scale-110", stat.color)}>
                <stat.icon className="h-8 w-8" />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400">{stat.label}</p>
                <p className="text-3xl font-serif font-black text-brand-900 tracking-tight">{stat.value}</p>
                <p className="text-[10px] font-bold text-brand-400/60 uppercase tracking-widest">{stat.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Clinical Catalog Viewer */}
      <Card className="border-brand-200 shadow-premium rounded-[3rem] overflow-hidden bg-white border-2">
        <CardHeader className="p-10 border-b border-brand-100 bg-brand-50/20">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div className="space-y-2">
              <CardTitle className="text-3xl font-serif font-black text-brand-900 tracking-tight">Clinical Catalog Registry</CardTitle>
              <CardDescription className="text-brand-500 font-medium max-w-xl">
                Cryptographic batch tracking and stability monitoring for all therapeutic reagents in the NutriBake fulfillment network.
              </CardDescription>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto">
              <div className="relative flex-1 w-full sm:w-80">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-300" />
                <Input 
                  placeholder="ID, Name, or Batch Code..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-14 h-14 rounded-2xl border-brand-200 bg-white/50 focus:ring-brand-900 font-medium placeholder:text-brand-200"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="h-14 w-full sm:w-56 rounded-2xl border-brand-200 bg-white/50 font-black uppercase tracking-widest text-[10px] text-brand-900">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent className="rounded-2xl border-brand-200">
                  <SelectItem value="all">Scientific All</SelectItem>
                  <SelectItem value="reagent">Reagent Catalyst</SelectItem>
                  <SelectItem value="base">Structural Base</SelectItem>
                  <SelectItem value="sweetener">Sweetening Adjunct</SelectItem>
                  <SelectItem value="stabilizer">Shelf-life Stabilizer</SelectItem>
                  <SelectItem value="flavor">Aromatic Extract</SelectItem>
                  <SelectItem value="clinical">Clinical Grade</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="min-w-[1200px]">
              <Table>
                <TableHeader className="bg-brand-50/30">
                  <TableRow className="hover:bg-transparent border-brand-100 h-20">
                    <TableHead className="pl-10 text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Registry ID & Name</TableHead>
                    <TableHead className="text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Supply Quantum</TableHead>
                    <TableHead className="text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Min. Barrier</TableHead>
                    <TableHead className="text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Batch Protocol</TableHead>
                    <TableHead className="text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Expiry Metric</TableHead>
                    <TableHead className="text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Status</TableHead>
                    <TableHead className="pr-10 text-right text-brand-700 font-black uppercase tracking-[0.2em] text-[10px]">Protocols</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence mode="popLayout">
                    {filteredIngredients.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={7} className="h-96 text-center">
                          <div className="flex flex-col items-center gap-6 text-brand-300">
                            <div className="h-24 w-24 rounded-full bg-brand-50 flex items-center justify-center">
                              <Search className="h-10 w-10 opacity-20" />
                            </div>
                            <div className="space-y-1">
                              <p className="font-black uppercase tracking-[0.3em] text-sm text-brand-900">No Reagents Found</p>
                              <p className="text-xs font-medium text-brand-400">Refine your search parameters or enroll a new reagent.</p>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    ) : (
                      filteredIngredients.map((ing) => {
                        const stockPercentage = (ing.stock / (ing.minStock * 5)) * 100;
                        const isLow = ing.stock <= ing.minStock;
                        const expiry = getExpiryStatus(ing.expiryDate);
                        
                        return (
                          <motion.tr 
                            key={ing.id}
                            layout
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="hover:bg-brand-50/50 border-brand-100 transition-colors h-28 group"
                          >
                            <TableCell className="pl-10">
                              <div className="flex items-center gap-5">
                                <div className="h-14 w-14 rounded-2xl bg-brand-50 text-brand-900 flex items-center justify-center border-2 border-brand-100 shadow-soft group-hover:bg-white group-hover:scale-110 transition-all shrink-0 font-black">
                                  <FlaskConical className="h-6 w-6 opacity-40" />
                                </div>
                                <div className="flex flex-col min-w-0">
                                  <span className="font-serif font-black text-brand-900 text-lg tracking-tight truncate">{ing.name}</span>
                                  <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest border-brand-200 text-brand-400 py-0.5">
                                      {ing.category}
                                    </Badge>
                                    <span className="text-[10px] text-brand-400 font-bold uppercase tracking-widest opacity-50">#{ing.id}</span>
                                  </div>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col gap-3 w-48">
                                <div className="flex justify-between items-end">
                                  <div className="flex flex-col">
                                    <span className="text-xl font-serif font-black text-brand-900">{ing.stock}</span>
                                    <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">{ing.unit} available</span>
                                  </div>
                                  <span className={cn("text-xs font-black uppercase tracking-widest", isLow ? "text-red-500 animate-pulse" : "text-brand-900")}>
                                    {Math.min(100, Math.round(stockPercentage))}%
                                  </span>
                                </div>
                                <Progress 
                                  value={stockPercentage} 
                                  className={cn(
                                    "h-2 rounded-full border border-brand-100/50 shadow-inner",
                                    isLow ? "bg-red-50" : "bg-brand-50"
                                  )}
                                  indicatorClassName={isLow ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-brand-900 shadow-[0_0_10px_rgba(0,0,0,0.2)]"}
                                />
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col">
                                <span className="font-serif font-black text-brand-900 text-lg">{ing.minStock}</span>
                                <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">{ing.unit} barrier</span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col gap-1.5">
                                <div className="flex items-center gap-2 text-xs font-black text-brand-900 uppercase tracking-tight">
                                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
                                  {ing.batchId}
                                </div>
                                <div className="flex items-center gap-2 text-[10px] text-brand-400 font-bold uppercase tracking-widest truncate max-w-[150px]">
                                  {ing.supplier}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2 text-xs font-bold text-brand-900">
                                  <Calendar className="h-4 w-4 text-brand-300" />
                                  {ing.expiryDate}
                                </div>
                                <Badge className={cn("inline-flex w-fit text-[9px] font-black uppercase tracking-widest border py-0.5", expiry.color)}>
                                  {expiry.label}
                                </Badge>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge className={cn(
                                "rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-[0.2em] border-none shadow-premium transition-all group-hover:scale-105 inline-flex items-center gap-2",
                                isLow ? "bg-red-600 text-white" : "bg-brand-900 text-brand-50"
                              )}>
                                {isLow && <AlertTriangle className="h-3 w-3" />}
                                {isLow ? 'Critical' : 'Stable'}
                              </Badge>
                            </TableCell>
                            <TableCell className="pr-10 text-right">
                              <div className="flex justify-end gap-3 opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                <Dialog>
                                  <DialogTrigger asChild>
                                    <Button 
                                      variant="ghost" 
                                      size="icon" 
                                      onClick={() => setEditingIngredient(ing)}
                                      className="h-12 w-12 rounded-2xl text-brand-400 hover:text-brand-900 hover:bg-white hover:shadow-soft transition-all"
                                    >
                                      <Edit2 className="h-5 w-5" />
                                    </Button>
                                  </DialogTrigger>
                                  <DialogContent className="sm:max-w-[700px] rounded-[3rem] p-0 overflow-hidden bg-white border-brand-200 shadow-2xl">
                                    <IngredientForm 
                                      initialData={ing} 
                                      onSubmit={(updated) => handleUpdate({...updated, id: ing.id} as Ingredient)} 
                                      onClose={() => setEditingIngredient(null)}
                                      title="Update Reagent Protocol" 
                                      subtitle="Modify the technical parameters for the existing reagent log." 
                                    />
                                  </DialogContent>
                                </Dialog>

                                <AlertDialog>
                                  <AlertDialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-12 w-12 rounded-2xl text-brand-400 hover:text-red-600 hover:bg-red-50 hover:shadow-soft transition-all">
                                      <Trash2 className="h-5 w-5" />
                                    </Button>
                                  </AlertDialogTrigger>
                                  <AlertDialogContent className="rounded-[2.5rem] border-brand-200 p-10 bg-white">
                                    <AlertDialogHeader className="space-y-4">
                                      <div className="h-16 w-16 rounded-[1.5rem] bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-4">
                                        <AlertTriangle className="h-8 w-8" />
                                      </div>
                                      <AlertDialogTitle className="text-3xl font-serif font-black text-brand-900 text-center tracking-tight">Purge Reagent Record?</AlertDialogTitle>
                                      <AlertDialogDescription className="text-center text-brand-500 font-medium">
                                        This action will permanently purge <span className="text-brand-900 font-bold font-serif">{ing.name}</span> from the NutriBake fulfillment network. This operation is irreversible.
                                      </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter className="mt-10 gap-4 sm:justify-center">
                                      <AlertDialogCancel 
                                        variant="outline" 
                                        size="default"
                                        className="h-14 px-10 rounded-2xl border-brand-200 font-black uppercase tracking-widest text-[10px] text-brand-400 hover:bg-brand-50"
                                      >
                                        Abort Neutralization
                                      </AlertDialogCancel>
                                      <AlertDialogAction 
                                        onClick={() => handleDelete(ing.id)} 
                                        className="h-14 px-10 bg-red-600 hover:bg-red-700 rounded-2xl text-white font-black uppercase tracking-widest text-[10px] shadow-lg shadow-red-200 transition-all"
                                      >
                                        Execute Purge
                                      </AlertDialogAction>
                                    </AlertDialogFooter>
                                  </AlertDialogContent>
                                </AlertDialog>
                              </div>
                            </TableCell>
                          </motion.tr>
                        );
                      })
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

interface IngredientFormProps {
  initialData?: Partial<Ingredient>;
  onSubmit: (data: Omit<Ingredient, 'id'>) => void;
  onClose: () => void;
  title: string;
  subtitle: string;
}

function IngredientForm({ initialData, onSubmit, onClose, title, subtitle }: IngredientFormProps) {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    category: initialData?.category || 'reagent' as Ingredient['category'],
    stock: initialData?.stock || 0,
    unit: initialData?.unit || 'kg',
    minStock: initialData?.minStock || 0,
    expiryDate: initialData?.expiryDate || new Date().toISOString().split('T')[0],
    batchId: initialData?.batchId || `B-${Math.random().toString(36).substring(7).toUpperCase()}`,
    supplier: initialData?.supplier || 'Nutri-Logic Labs',
    nutritionPer100g: initialData?.nutritionPer100g || { calories: 0, protein: 0, sugar: 0, fat: 0 }
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData as any);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col h-full">
      <div className="p-10 bg-brand-900 text-brand-50 relative overflow-hidden shrink-0">
        <div className="absolute top-10 right-10 opacity-10">
          <Database className="h-24 w-24" />
        </div>
        <div className="space-y-2 relative z-10">
          <h2 className="text-3xl font-serif font-black tracking-tight">{title}</h2>
          <p className="text-brand-300 font-bold uppercase tracking-[0.2em] text-[10px]">{subtitle}</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto max-h-[70vh] p-10 space-y-10 scrollbar-hide">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Reagent Identity</Label>
            <Input 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
              className="h-14 rounded-2xl border-2 border-brand-100 focus:ring-brand-900 bg-brand-50/50 font-bold" 
              placeholder="Biological Name..." 
              required
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Laboratory Classification</Label>
            <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v as any})}>
              <SelectTrigger className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-black uppercase tracking-widest text-[10px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="rounded-2xl border-brand-200">
                <SelectItem value="reagent">Reagent Catalyst</SelectItem>
                <SelectItem value="base">Structural Base</SelectItem>
                <SelectItem value="sweetener">Sweetening Adjunct</SelectItem>
                <SelectItem value="stabilizer">Shelf-life Stabilizer</SelectItem>
                <SelectItem value="flavor">Aromatic Extract</SelectItem>
                <SelectItem value="clinical">Clinical Grade</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Supply Quantum</Label>
            <Input 
              type="number"
              value={formData.stock} 
              onChange={e => setFormData({...formData, stock: parseFloat(e.target.value)})} 
              className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
              required
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Unit Metric</Label>
            <Input 
              value={formData.unit} 
              onChange={e => setFormData({...formData, unit: e.target.value})} 
              className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
              placeholder="kg, L, mg..." 
              required
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Min. Barrier</Label>
            <Input 
              type="number"
              value={formData.minStock} 
              onChange={e => setFormData({...formData, minStock: parseFloat(e.target.value)})} 
              className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Stability Expiration</Label>
            <Input 
              type="date"
              value={formData.expiryDate} 
              onChange={e => setFormData({...formData, expiryDate: e.target.value})} 
              className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
              required
            />
          </div>
          <div className="space-y-3">
            <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Batch Protocol ID</Label>
            <Input 
              value={formData.batchId} 
              onChange={e => setFormData({...formData, batchId: e.target.value})} 
              className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
              required
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-400 ml-1">Official Supplier Laboratory</Label>
          <Input 
            value={formData.supplier} 
            onChange={e => setFormData({...formData, supplier: e.target.value})} 
            className="h-14 rounded-2xl border-2 border-brand-100 bg-brand-50/50 font-bold" 
            placeholder="Authorized supplier name..." 
            required
          />
        </div>

        <div className="space-y-6 pt-4 border-t border-brand-100">
          <Label className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-900 border-b border-brand-900 pb-2 flex items-center gap-2">
            <FlaskConical className="h-4 w-4" />
            Nutritional Bio-Assay (Per 100g/ml)
          </Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Calories', 'Protein', 'Sugar', 'Fat'].map(field => (
              <div key={field} className="space-y-2">
                <Label className="text-[8px] font-black uppercase tracking-widest text-brand-400 ml-1">{field}</Label>
                <Input 
                  type="number"
                  value={(formData.nutritionPer100g as any)[field.toLowerCase()]} 
                  onChange={e => setFormData({
                    ...formData, 
                    nutritionPer100g: {...formData.nutritionPer100g, [field.toLowerCase()]: parseFloat(e.target.value)}
                  })} 
                  className="h-12 rounded-xl border border-brand-200 bg-white font-bold text-center" 
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <DialogFooter className="p-10 bg-brand-50 border-t border-brand-100 flex gap-4 shrink-0">
        <Button 
          type="button" 
          variant="ghost" 
          className="h-14 px-10 rounded-2xl font-black uppercase tracking-widest text-[10px] text-brand-400 hover:bg-brand-100"
          onClick={onClose}
        >
          Discard Protocol
        </Button>
        <Button 
          type="submit" 
          className="h-14 px-12 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-premium hover:scale-105 transition-all"
        >
          Synchronize Registry
        </Button>
      </DialogFooter>
    </form>
  );
}
