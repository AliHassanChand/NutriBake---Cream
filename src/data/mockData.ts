import { Product, Order, Ingredient, Staff } from '../types';

export const products: Product[] = [
  {
    id: 'iry-gummies-1',
    name: 'IRY Functional Gummies',
    category: 'functional',
    short_description: 'Gelatin/pectin-based delivery system for targeted nutrient absorption.',
    full_description: 'IRY Gummies are a semi-solid confectionery system formulated using gelatin or pectin as a structuring agent, designed for targeted nutrient delivery. Production involves controlled heating, molding, and drying steps, with critical control points in temperature regulation, water activity, and microbial stability to ensure product safety and shelf life.',
    price: 12.0,
    image: 'https://picsum.photos/seed/functional-candies-lab/800/600',
    nutrition: {
      calories: 45,
      protein: 2,
      carbs: 10,
      fat: 0,
      sugar: 6
    },
    ingredients: ['Gelatin/Pectin', 'Fruit Extract', 'Vitamins', 'Natural Sweeteners'],
    benefits: ['Targeted nutrient delivery', 'High microbial stability', 'Convenient supplementation'],
    tags: ['Functional Confectionery', 'Nutrient Delivery', 'Lab Formulated'],
    warnings: ['Monitor daily intake']
  },
  {
    id: 'zeera-biscuits-1',
    name: 'Zeera Digestive Biscuits',
    category: 'functional',
    short_description: 'Low-moisture baked product incorporating cumin seeds for digestive functionality.',
    full_description: 'A low-moisture baked product incorporating cumin (Zeera) seeds for flavor and digestive functionality. Manufactured through dough mixing, sheeting, cutting, and baking, with key quality parameters including moisture control, fat oxidation stability, and uniform texture development.',
    price: 4.5,
    image: 'https://picsum.photos/seed/cumin-digestive-biscuits/800/600',
    nutrition: {
      calories: 120,
      protein: 3,
      carbs: 18,
      fat: 5,
      sugar: 2
    },
    ingredients: ['Whole Wheat Flour', 'Cumin Seeds', 'Vegetable Oil', 'Leavening Agents'],
    benefits: ['Supports digestive health', 'Anti-inflammatory cumin properties', 'Low moisture shelf stability'],
    tags: ['Digestive Support', 'Low Moisture', 'Baked Product'],
    warnings: ['Contains gluten']
  },
  {
    id: 'nutri-balls-1',
    name: 'High-Density Nutri Balls',
    category: 'clean-label',
    short_description: 'Minimally processed, no-bake energy spheres with cereals and nuts.',
    full_description: 'A minimally processed, no-bake product composed of cereals, nuts, and natural binders, developed for high nutrient density. Processing focuses on size reduction, mixing, and shaping, with HACCP emphasis on raw material quality, allergen control, and prevention of microbial contamination due to higher moisture ingredients.',
    price: 8.5,
    image: 'https://picsum.photos/seed/protein-balls-energy/800/600',
    nutrition: {
      calories: 180,
      protein: 7,
      carbs: 22,
      fat: 9,
      sugar: 5
    },
    ingredients: ['Cereals', 'Nuts', 'Honey', 'Natural Binders'],
    benefits: ['High nutrient density', 'Pure raw material quality', 'Instant energy release'],
    tags: ['No-Bake', 'Nutrient Dense', 'HACCP Controlled'],
    warnings: ['Contains nuts']
  },
  {
    id: 'cocolina-cookies-1',
    name: 'Cocolina Semolina Cookies',
    category: 'functional',
    short_description: 'Composite bakery product utilizing coconut and semolina for enhanced fiber.',
    full_description: 'A composite bakery product utilizing coconut and semolina to achieve enhanced texture and fiber content. The process involves creaming, dough formation, and baking, with critical factors including fat distribution, baking temperature profiles, and moisture reduction for shelf stability.',
    price: 5.8,
    image: 'https://picsum.photos/seed/coconut-cookies-baked/800/600',
    nutrition: {
      calories: 150,
      protein: 4,
      carbs: 20,
      fat: 7,
      sugar: 4
    },
    ingredients: ['Semolina', 'Coconut Flakes', 'Butter', 'Cane Sugar'],
    benefits: ['Enhanced dietary fiber', 'Unique composite texture', 'Shelf stable formulation'],
    tags: ['High Fiber', 'Semolina Based', 'Coconut Composite'],
    warnings: ['Contains gluten']
  },
  {
    id: 'tea-cakes-1',
    name: 'Uniform Crumb Tea Cakes',
    category: 'low-calorie',
    short_description: 'Aerated bakery products with standardized emulsification and softness.',
    full_description: 'Aerated bakery products produced through batter preparation, controlled mixing, and baking to achieve a uniform crumb structure. Industrial production emphasizes emulsification efficiency, leavening control, and post-bake handling to maintain softness and extend shelf life.',
    price: 6.2,
    image: 'https://picsum.photos/seed/vanilla-pound-cake/800/600',
    nutrition: {
      calories: 160,
      protein: 3,
      carbs: 25,
      fat: 5,
      sugar: 8
    },
    ingredients: ['Fine Bake Flour', 'Eggs', 'Emulsifiers', 'Leavening Agents'],
    benefits: ['Soft crumb structure', 'Extended shelf life', 'High aeration efficiency'],
    tags: ['Aerated Product', 'Industrial Precision', 'Tea Time'],
    warnings: ['Contains eggs', 'Contains gluten']
  },
  {
    id: 'banana-bread-functional-1',
    name: 'Resistant Starch Banana Bread',
    category: 'functional',
    short_description: 'Functional bread with banana flour for resistant starch and fiber.',
    full_description: 'A functional bread formulated with banana flour as a partial or complete wheat substitute, contributing resistant starch and dietary fiber. Processing includes optimized hydration, mixing, proofing, and baking, with critical control over dough rheology, fermentation, and moisture retention.',
    price: 9.5,
    image: 'https://picsum.photos/seed/banana-bread/800/600',
    nutrition: {
      calories: 190,
      protein: 5,
      carbs: 38,
      fat: 3,
      sugar: 4
    },
    ingredients: ['Banana Flour', 'Wheat Substitute', 'Yeast', 'Filtered Water'],
    benefits: ['Rich in resistant starch', 'Supports glycemic control', 'Dough rheology optimization'],
    tags: ['Gluten-Free Alternative', 'Glycemic Control', 'Functional Bread'],
    warnings: ['Contains specialized starches']
  },
  {
    id: 'cupcakes-controlled-1',
    name: 'Precision Portion Cupcakes',
    category: 'low-calorie',
    short_description: 'Portion-controlled aerated treats with standardized batter systems.',
    full_description: 'Portion-controlled aerated bakery products produced via standardized batter systems and baked in individual molds. Key processing considerations include batter aeration, heat transfer uniformity, and frosting application under hygienic conditions to ensure consistency and product safety.',
    price: 3.5,
    image: 'https://picsum.photos/seed/clinical-cupcake-portion/800/600',
    nutrition: {
      calories: 130,
      protein: 2,
      carbs: 20,
      fat: 4,
      sugar: 6
    },
    ingredients: ['Standardized Batter', 'Natural Frosting', 'Uniform Heat Flour'],
    benefits: ['Portion controlled density', 'Hygienic production safety', 'Consistent heat transfer'],
    tags: ['Portion Control', 'Hygienic Control', 'Standardized'],
    warnings: ['Contains dairy']
  }
];

export const ingredients: Ingredient[] = [
  { 
    id: 'i1', 
    name: 'Almond Flour', 
    category: 'base',
    stock: 50, 
    unit: 'kg', 
    minStock: 10, 
    expiryDate: '2024-12-01',
    batchId: 'B-AL-001',
    supplier: 'Global Nutri-Supplies',
    nutritionPer100g: { calories: 576, protein: 21, sugar: 4, fat: 49 } 
  },
  { 
    id: 'i2', 
    name: 'Stevia', 
    category: 'sweetener',
    stock: 5, 
    unit: 'kg', 
    minStock: 1, 
    expiryDate: '2025-06-15',
    batchId: 'B-ST-042',
    supplier: 'BioSweet Labs',
    nutritionPer100g: { calories: 0, protein: 0, sugar: 0, fat: 0 } 
  },
  { 
    id: 'i3', 
    name: 'Dark Chocolate', 
    category: 'flavor',
    stock: 20, 
    unit: 'kg', 
    minStock: 5, 
    expiryDate: '2024-08-20',
    batchId: 'B-CH-112',
    supplier: 'Pure Cocoa Co.',
    nutritionPer100g: { calories: 546, protein: 5, sugar: 48, fat: 31 } 
  },
  { 
    id: 'i4', 
    name: 'Whey Protein', 
    category: 'reagent',
    stock: 15, 
    unit: 'kg', 
    minStock: 3, 
    expiryDate: '2024-11-10',
    batchId: 'B-WP-009',
    supplier: 'MuscleLab Pro',
    nutritionPer100g: { calories: 360, protein: 80, sugar: 5, fat: 2 } 
  }
];

export const orders: Order[] = [
  {
    id: 'ORD-001',
    customerName: 'John Doe',
    items: [{ productId: '1', quantity: 2 }, { productId: '2', quantity: 1 }],
    total: 14.0,
    status: 'preparing',
    createdAt: new Date().toISOString()
  },
  {
    id: 'ORD-002',
    customerName: 'Jane Smith',
    items: [{ productId: '3', quantity: 3 }],
    total: 16.5,
    status: 'pending',
    createdAt: new Date().toISOString()
  }
];

export const staff: Staff[] = [
  { id: 's1', name: 'Dr. Sarah Chen', role: 'nutritionist', email: 'sarah@nutribake.com', status: 'active' },
  { id: 's2', name: 'Chef Marco', role: 'chef', email: 'marco@nutribake.com', status: 'active' },
  { id: 's3', name: 'Admin Alice', role: 'admin', email: 'alice@nutribake.com', status: 'active' }
];
