export interface Product {
  id: string;
  name: string;
  category: 'diabetic' | 'high-protein' | 'low-calorie' | 'standard' | 'functional' | 'clean-label';
  short_description: string;
  full_description: string;
  price: number;
  image: string;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    sugar: number;
  };
  ingredients: string[];
  benefits: string[];
  tags: string[];
  warnings: string[];
}

export interface Order {
  id: string;
  customerName: string;
  items: { productId: string; quantity: number }[];
  total: number;
  status: 'pending' | 'preparing' | 'ready' | 'delivered';
  createdAt: string;
}

export interface Ingredient {
  id: string;
  name: string;
  category: 'reagent' | 'base' | 'sweetener' | 'stabilizer' | 'flavor' | 'clinical';
  stock: number;
  unit: string;
  minStock: number;
  expiryDate: string;
  batchId: string;
  supplier: string;
  nutritionPer100g: {
    calories: number;
    protein: number;
    sugar: number;
    fat: number;
  };
}

export interface Staff {
  id: string;
  name: string;
  role: 'admin' | 'chef' | 'nutritionist' | 'staff';
  email: string;
  status: 'active' | 'inactive';
}
