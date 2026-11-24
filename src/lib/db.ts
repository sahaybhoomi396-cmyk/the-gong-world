import fs from 'fs';
import path from 'path';

export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  category: string;
  price: number;
  brand: string;
  imageUrl: string;
  images: string[];
  stock: number;
  isNew: boolean;
  hamperEligible?: boolean;
  hamperCategory?: string; // "Perfume" | "Chocolate" | "Candle" | "Home/Decor" | "Other"
  giftFor?: 'Him' | 'Her' | 'Both'; // audience for Gifts for Him / Gifts for Her collections
};

export type HamperBoxTier = {
  id: number;
  slug: string;
  name: string;
  description: string;
  basePrice: number;
  maxItems: number;
  imageUrl: string;
};

export type AdminUser = {
  email: string;
  passwordHash: string;
};

const DATA_DIR = path.join(process.cwd(), 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const HAMPER_BOXES_FILE = path.join(DATA_DIR, 'hamper_boxes.json');

// --- Product File Helper ---
function ensureProductsFile(): Product[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(PRODUCTS_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(PRODUCTS_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveProductsToFile(products: Product[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2), 'utf-8');
  } catch {
    // ignore
  }
}

// --- Hamper Boxes File Helper ---
function ensureHamperBoxesFile(): HamperBoxTier[] {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(HAMPER_BOXES_FILE)) {
      const initial: HamperBoxTier[] = [
        {
          id: 1,
          slug: 'the-petite-trunk',
          name: 'The Petite Trunk',
          description: 'Hand-stitched linen-bound keepsake box with custom gold foil monogramming, silk ribbon, and wax-sealed card.',
          basePrice: 2500,
          maxItems: 3,
          imageUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1000&auto=format&fit=crop',
        },
        {
          id: 2,
          slug: 'the-atelier-chest',
          name: 'The Atelier Chest',
          description: 'Rigid velvet-lined presentation chest with dual magnetic brass closures and bespoke floral wrapping.',
          basePrice: 4500,
          maxItems: 5,
          imageUrl: 'https://images.unsplash.com/photo-1513885535751-8b9238bd45d1?q=80&w=1000&auto=format&fit=crop',
        },
        {
          id: 3,
          slug: 'the-grand-shaadi-trunk',
          name: 'The Grand Shaadi Trunk',
          description: 'Grand artisanal leatherette wedding trunk with double-tier velvet tray inserts, bronze lock, and custom calligraphy parchment.',
          basePrice: 7500,
          maxItems: 8,
          imageUrl: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?q=80&w=1000&auto=format&fit=crop',
        },
      ];
      fs.writeFileSync(HAMPER_BOXES_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(HAMPER_BOXES_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveHamperBoxesToFile(boxes: HamperBoxTier[]): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(HAMPER_BOXES_FILE, JSON.stringify(boxes, null, 2), 'utf-8');
  } catch {
    // ignore
  }
}

const adminStore: AdminUser = {
  email: process.env.ADMIN_EMAIL || 'sahaybhoomi6@gmail.com',
  passwordHash: process.env.ADMIN_INITIAL_PASSWORD || 'password123',
};

// --- Product CRUD ---
export const fetchAllProducts = async (): Promise<Product[]> => {
  return ensureProductsFile();
};

export const fetchProductBySlug = async (slug: string): Promise<Product | null> => {
  const products = ensureProductsFile();
  return products.find((p) => p.slug === slug) || null;
};

export const fetchProductById = async (id: number): Promise<Product | null> => {
  const products = ensureProductsFile();
  return products.find((p) => p.id === id) || null;
};

export const fetchHamperEligibleProducts = async (): Promise<Product[]> => {
  const products = ensureProductsFile();
  return products.filter((p) => p.hamperEligible === true || p.category === 'Hampers');
};

export const createProduct = async (data: Omit<Product, 'id'>): Promise<Product> => {
  const products = ensureProductsFile();
  const newId = products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
  const newProduct: Product = {
    id: newId,
    ...data,
    description: data.description || '',
    category: data.category || 'Fragrances',
    brand: data.brand || 'The Gong World',
    imageUrl: data.imageUrl || 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1000&auto=format&fit=crop',
    images: data.images && data.images.length > 0 ? data.images : [data.imageUrl],
    stock: data.stock ?? 10,
    isNew: data.isNew ?? false,
    hamperEligible: data.hamperEligible ?? true,
    hamperCategory: data.hamperCategory || 'Perfume',
  };

  products.unshift(newProduct);
  saveProductsToFile(products);
  return newProduct;
};

export const updateProduct = async (id: number, data: Partial<Omit<Product, 'id'>>): Promise<Product | null> => {
  const products = ensureProductsFile();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated: Product = {
    ...existing,
    ...data,
    images: data.images || (data.imageUrl ? [data.imageUrl] : existing.images),
  };

  products[index] = updated;
  saveProductsToFile(products);
  return updated;
};

export const deleteProduct = async (id: number): Promise<boolean> => {
  const products = ensureProductsFile();
  const initialLength = products.length;
  const filtered = products.filter((p) => p.id !== id);

  if (filtered.length < initialLength) {
    saveProductsToFile(filtered);
    return true;
  }
  return false;
};

// --- Hamper Box CRUD ---
export const fetchAllHamperBoxes = async (): Promise<HamperBoxTier[]> => {
  return ensureHamperBoxesFile();
};

export const fetchHamperBoxById = async (id: number): Promise<HamperBoxTier | null> => {
  const boxes = ensureHamperBoxesFile();
  return boxes.find((b) => b.id === id) || null;
};

export const createHamperBox = async (data: Omit<HamperBoxTier, 'id'>): Promise<HamperBoxTier> => {
  const boxes = ensureHamperBoxesFile();
  const newId = boxes.length > 0 ? Math.max(...boxes.map((b) => b.id)) + 1 : 1;
  const newBox: HamperBoxTier = {
    id: newId,
    ...data,
    slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
  };

  boxes.push(newBox);
  saveHamperBoxesToFile(boxes);
  return newBox;
};

export const updateHamperBox = async (id: number, data: Partial<Omit<HamperBoxTier, 'id'>>): Promise<HamperBoxTier | null> => {
  const boxes = ensureHamperBoxesFile();
  const index = boxes.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const updated: HamperBoxTier = {
    ...boxes[index],
    ...data,
  };

  boxes[index] = updated;
  saveHamperBoxesToFile(boxes);
  return updated;
};

export const deleteHamperBox = async (id: number): Promise<boolean> => {
  const boxes = ensureHamperBoxesFile();
  const initialLength = boxes.length;
  const filtered = boxes.filter((b) => b.id !== id);

  if (filtered.length < initialLength) {
    saveHamperBoxesToFile(filtered);
    return true;
  }
  return false;
};

// Admin authentication
export const verifyAdminCredentials = async (email: string, password: string): Promise<boolean> => {
  return email.toLowerCase() === adminStore.email.toLowerCase() && password === adminStore.passwordHash;
};
