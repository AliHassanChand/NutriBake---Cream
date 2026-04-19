import { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Image as ImageIcon,
  FlaskConical,
  Save,
  ChevronRight,
  Database
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogFooter,
  DialogDescription
} from '@/components/ui/dialog';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { products as initialProducts } from '@/data/mockData';
import { Product } from '@/types';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function ProductManagement() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: 'functional' as any,
    short_description: '',
    full_description: '',
    price: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    sugar: '',
    ingredients: '',
    benefits: '',
    tags: '',
    warnings: '',
    image: 'https://picsum.photos/seed/new-bake/800/600'
  });

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const resetForm = () => {
    setFormData({
        name: '',
        category: 'functional',
        short_description: '',
        full_description: '',
        price: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        sugar: '',
        ingredients: '',
        benefits: '',
        tags: '',
        warnings: '',
        image: 'https://picsum.photos/seed/new-bake/800/600'
    });
  };

  const handleCreate = () => {
    const newProduct: Product = {
      id: `prod-${Date.now()}`,
      name: formData.name,
      category: formData.category,
      short_description: formData.short_description,
      full_description: formData.full_description,
      price: parseFloat(formData.price) || 0,
      image: formData.image,
      nutrition: {
        calories: parseInt(formData.calories) || 0,
        protein: parseInt(formData.protein) || 0,
        carbs: parseInt(formData.carbs) || 0,
        fat: parseInt(formData.fat) || 0,
        sugar: parseInt(formData.sugar) || 0,
      },
      ingredients: formData.ingredients.split(',').map(s => s.trim()),
      benefits: formData.benefits.split(',').map(s => s.trim()),
      tags: formData.tags.split(',').map(s => s.trim()),
      warnings: formData.warnings.split(',').map(s => s.trim())
    };

    setProducts([newProduct, ...products]);
    setIsCreateOpen(false);
    resetForm();
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
        name: product.name,
        category: product.category,
        short_description: product.short_description,
        full_description: product.full_description,
        price: product.price.toString(),
        calories: product.nutrition.calories.toString(),
        protein: product.nutrition.protein.toString(),
        carbs: product.nutrition.carbs.toString(),
        fat: product.nutrition.fat.toString(),
        sugar: product.nutrition.sugar.toString(),
        ingredients: product.ingredients.join(', '),
        benefits: product.benefits.join(', '),
        tags: product.tags.join(', '),
        warnings: product.warnings.join(', '),
        image: product.image
    });
    setIsEditOpen(true);
  };

  const handleUpdate = () => {
    if (!editingProduct) return;
    
    const updatedProducts = products.map(p => {
        if (p.id === editingProduct.id) {
            return {
                ...p,
                name: formData.name,
                category: formData.category,
                short_description: formData.short_description,
                full_description: formData.full_description,
                price: parseFloat(formData.price) || 0,
                nutrition: {
                    calories: parseInt(formData.calories) || 0,
                    protein: parseInt(formData.protein) || 0,
                    carbs: parseInt(formData.carbs) || 0,
                    fat: parseInt(formData.fat) || 0,
                    sugar: parseInt(formData.sugar) || 0,
                },
                ingredients: formData.ingredients.split(',').map(s => s.trim()),
                benefits: formData.benefits.split(',').map(s => s.trim()),
                tags: formData.tags.split(',').map(s => s.trim()),
                warnings: formData.warnings.split(',').map(s => s.trim())
            };
        }
        return p;
    });

    setProducts(updatedProducts);
    setIsEditOpen(false);
    setEditingProduct(null);
    resetForm();
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-serif font-bold text-brand-900">System Product Management</h1>
          <p className="text-brand-600 font-medium font-serif italic">Advanced R&D Data Controls for NutriBake Operations</p>
        </div>
        
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="h-14 bg-brand-900 hover:bg-brand-800 text-brand-50 rounded-2xl px-10 shadow-premium transition-all hover:scale-105">
              <Plus className="mr-2 h-5 w-5" /> New Formulation
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[800px] h-[90vh] p-0 rounded-[3rem] overflow-hidden">
            <DialogHeader className="p-10 bg-brand-50 border-b border-brand-100">
              <DialogTitle className="text-3xl font-serif font-bold text-brand-900">Research Entry Form</DialogTitle>
              <DialogDescription className="text-brand-600 font-medium">Input clinical and production data for a new functional product.</DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-full">
              <div className="p-10 space-y-10 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Biological Name</Label>
                    <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="Banana Flour Bread..." />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">System Classification</Label>
                    <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v as any})}>
                      <SelectTrigger className="h-14 rounded-2xl border-brand-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="functional">Functional</SelectItem>
                        <SelectItem value="clean-label">Clean Label</SelectItem>
                        <SelectItem value="diabetic">Diabetic Friendly</SelectItem>
                        <SelectItem value="high-protein">High Protein</SelectItem>
                        <SelectItem value="low-calorie">Low Calorie</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Short System Description</Label>
                  <Input value={formData.short_description} onChange={e => setFormData({...formData, short_description: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="Primary functional tagline..." />
                </div>

                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Full Clinical Characterization</Label>
                  <Textarea value={formData.full_description} onChange={e => setFormData({...formData, full_description: e.target.value})} className="rounded-2xl border-brand-200 min-h-[120px]" placeholder="Detailed product research data..." />
                </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {['Calories', 'Protein', 'Carbs', 'Fat'].map(field => (
                 <div key={field} className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">{field}</Label>
                    <Input type="number" value={(formData as any)[field.toLowerCase()]} onChange={e => setFormData({...formData, [field.toLowerCase()]: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="0" />
                 </div>
               ))}
            </div>

                <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Ingredients (Comma Separated)</Label>
                    <Textarea value={formData.ingredients} onChange={e => setFormData({...formData, ingredients: e.target.value})} className="rounded-2xl border-brand-200" placeholder="Banana flour, active yeast..." />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Functional Benefits</Label>
                    <Input value={formData.benefits} onChange={e => setFormData({...formData, benefits: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="Benefit 1, Benefit 2..." />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Biological Alerts (Warnings)</Label>
                    <Input value={formData.warnings} onChange={e => setFormData({...formData, warnings: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="Contains gluten, etc..." />
                  </div>
                </div>

                <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Tags</Label>
                    <Input value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="h-14 rounded-2xl border-brand-200" placeholder="High Fiber, Clean Label..." />
                </div>
              </div>
            </ScrollArea>
            <DialogFooter className="p-10 bg-brand-50 border-t border-brand-100">
               <Button variant="ghost" onClick={() => setIsCreateOpen(false)} className="h-14 rounded-2xl font-bold px-10">Cancel</Button>
               <Button onClick={handleCreate} className="h-14 bg-brand-400 text-brand-900 rounded-2xl px-12 font-bold shadow-xl">Complete Entry</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
          <DialogContent className="sm:max-w-[800px] h-[90vh] p-0 rounded-[3rem] overflow-hidden">
            <DialogHeader className="p-10 bg-brand-900 text-white">
              <DialogTitle className="text-3xl font-serif font-bold">Edit Formulation Log</DialogTitle>
              <DialogDescription className="text-brand-300 font-medium">Update precise data points for {editingProduct?.name}.</DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-full">
              <div className="p-10 space-y-10 pb-32">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Biological Name</Label>
                    <Input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="h-14 rounded-2xl border-brand-200" />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">System Classification</Label>
                    <Select value={formData.category} onValueChange={v => setFormData({...formData, category: v as any})}>
                      <SelectTrigger className="h-14 rounded-2xl border-brand-200">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        <SelectItem value="functional">Functional</SelectItem>
                        <SelectItem value="clean-label">Clean Label</SelectItem>
                        <SelectItem value="diabetic">Diabetic Friendly</SelectItem>
                        <SelectItem value="high-protein">High Protein</SelectItem>
                        <SelectItem value="low-calorie">Low Calorie</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-4 gap-4">
                   {['Calories', 'Protein', 'Carbs', 'Fat'].map(field => (
                     <div key={field} className="space-y-3">
                        <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">{field}</Label>
                        <Input type="number" value={(formData as any)[field.toLowerCase()]} onChange={e => setFormData({...formData, [field.toLowerCase()]: e.target.value})} className="h-14 rounded-2xl border-brand-200" />
                     </div>
                   ))}
                </div>
                <div className="space-y-3">
                  <Label className="text-xs font-bold uppercase tracking-widest text-brand-400">Full Clinical Characterization</Label>
                  <Textarea value={formData.full_description} onChange={e => setFormData({...formData, full_description: e.target.value})} className="rounded-2xl border-brand-200 min-h-[120px]" />
                </div>
              </div>
            </ScrollArea>
            <DialogFooter className="p-10 bg-brand-50 border-t border-brand-100">
               <Button onClick={handleUpdate} className="h-14 bg-brand-900 text-white rounded-2xl px-12 font-bold shadow-xl">Commit Changes</Button>
            </DialogFooter>
          </DialogContent>
      </Dialog>

      <Card className="border-brand-200 shadow-premium rounded-[3rem] overflow-hidden bg-white">
        <CardHeader className="p-10 border-b border-brand-100 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-3xl font-serif font-bold text-brand-900">Research Catalog</CardTitle>
            <div className="flex items-center gap-2 text-brand-500 font-medium italic">
                <Database className="h-4 w-4" />
                <span>Primary Biological Database</span>
            </div>
          </div>
          <div className="relative w-96">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-brand-300" />
            <Input value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Search biology logs..." className="pl-12 h-14 rounded-2xl border-brand-200 bg-brand-50/50" />
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="min-w-[1100px]">
              <Table>
                <TableHeader className="bg-brand-50">
                  <TableRow className="h-16 border-brand-100">
                    <TableHead className="pl-10 font-bold uppercase tracking-widest text-[10px]">Biological Formation</TableHead>
                    <TableHead className="font-bold uppercase tracking-widest text-[10px]">Classification</TableHead>
                    <TableHead className="font-bold uppercase tracking-widest text-[10px]">Nutritional Analysis</TableHead>
                    <TableHead className="font-bold uppercase tracking-widest text-[10px]">Tags</TableHead>
                    <TableHead className="pr-10 text-right font-bold uppercase tracking-widest text-[10px]">Action Controls</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredProducts.map(p => (
                    <TableRow key={p.id} className="h-28 border-brand-100 hover:bg-brand-50/30 transition-colors">
                      <TableCell className="pl-10">
                        <div className="flex items-center gap-6">
                          <div className="h-16 w-16 rounded-2xl overflow-hidden shadow-soft border border-brand-100">
                             <img src={p.image} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-brand-900 text-lg flex items-center gap-2">
                                {p.name} <FlaskConical className="h-3 w-3 text-brand-400" />
                            </span>
                            <span className="text-xs text-brand-400 font-medium line-clamp-1 max-w-sm">{p.short_description}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-brand-100 text-brand-900 font-bold px-4 py-1.5 rounded-full uppercase text-[10px]">
                            {p.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                           <span className="text-xs font-bold text-brand-900">{p.nutrition.calories} kcal</span>
                           <span className="text-xs text-brand-400">|</span>
                           <span className="text-xs font-bold text-brand-900">{p.nutrition.protein}g P</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1 flex-wrap max-w-xs">
                            {p.tags.map((t, i) => (
                                 <Badge key={i} variant="outline" className="text-[9px] border-brand-200 text-brand-500 font-bold">{t}</Badge>
                            ))}
                        </div>
                      </TableCell>
                      <TableCell className="pr-10 text-right">
                        <div className="flex justify-end gap-2">
                          <Button onClick={() => handleEdit(p)} variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-brand-100 text-brand-400 hover:text-brand-900 transition-all">
                             <Edit2 className="h-5 w-5" />
                          </Button>
                          <Button onClick={() => setProducts(products.filter(item => item.id !== p.id))} variant="ghost" size="icon" className="h-12 w-12 rounded-2xl hover:bg-red-50 text-brand-400 hover:text-red-600 transition-all">
                             <Trash2 className="h-5 w-5" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Global disclaimer included here conceptually, but usually in layout/footer */}
    </div>
  );
}
