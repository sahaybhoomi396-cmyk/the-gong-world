import { Redis } from '@upstash/redis';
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
  volume?: string; // e.g., "100 ml", "50 ml", "90 ml"
  swarovskiCollection?: string; // e.g., "Ariana Grande", "Millenia", "Gema"
  mrp?: number; // Official retail MRP before Pre-Order discount
  discountPercent?: number; // 20 | 25 | 30
  isPreOrder?: boolean; // True for Pre-Order Only pieces
  hamperEligible?: boolean;
  hamperCategory?: string; // "Perfume" | "Chocolate" | "Candle" | "Home/Decor" | "Jewellery" | "Lingerie" | "Other"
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

// --- Storage backend: Upstash Redis in production, JSON files locally ---
const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
const redis = REDIS_URL && REDIS_TOKEN ? new Redis({ url: REDIS_URL, token: REDIS_TOKEN }) : null;

function readJsonFile<T>(file: string): T | null {
  try {
    if (!fs.existsSync(file)) return null;
    return JSON.parse(fs.readFileSync(file, 'utf-8')) as T;
  } catch {
    return null;
  }
}

function writeJsonFile(file: string, data: unknown): void {
  try {
    if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf-8');
  } catch {
    // read-only filesystem (e.g. serverless without a database)
  }
}

async function loadCollection<T>(key: string, file: string, fallback: T[]): Promise<T[]> {
  if (redis) {
    const stored = await redis.get<T[]>(key);
    if (stored) return stored;
    // First run: seed Redis from the bundled JSON file
    const seed = readJsonFile<T[]>(file) ?? fallback;
    await redis.set(key, seed);
    return seed;
  }
  return readJsonFile<T[]>(file) ?? fallback;
}

async function saveCollection<T>(key: string, file: string, data: T[]): Promise<void> {
  if (redis) {
    await redis.set(key, data);
    return;
  }
  writeJsonFile(file, data);
}

// --- Product File Helper ---
async function ensureProductsFile(): Promise<Product[]> {
  const products = await loadCollection<Product>('products', PRODUCTS_FILE, []);
  if (redis) {
    const migrated = await redis.get<boolean>('products_csv_catalog_v9');
    if (!migrated) {
      const removedSlugs = new Set([
        'rose-gold-crest-scented-candle',
        'amber-palm-scented-candle',
        'velvet-oud-scented-candle',
        'artisan-bronze-gong-candle',
        'santal-imperial-extrait',
        'velvet-amber-extrait',
        'solstice-botanique',
        'obsidian-noir-parfum',
      ]);
      const fileSeed = readJsonFile<Product[]>(PRODUCTS_FILE) ?? [];
      const seedBySlug = new Map(fileSeed.map((p) => [p.slug, p]));
      const activeProducts = products.filter(
        (p) => !removedSlugs.has(p.slug) && p.category !== 'Luxury Candles'
      );
      const existingSlugs = new Set(activeProducts.map((p) => p.slug));
      const newFromSeed = fileSeed.filter((p) => !existingSlugs.has(p.slug));
      const updatedExisting = activeProducts.map((p) => {
        const seedItem = seedBySlug.get(p.slug);
        if (!seedItem) return p;
        return {
          ...p,
          ...(seedItem.imageUrl ? { imageUrl: seedItem.imageUrl, images: seedItem.images } : {}),
          ...(seedItem.volume ? { volume: seedItem.volume } : {}),
          ...(seedItem.swarovskiCollection ? { swarovskiCollection: seedItem.swarovskiCollection } : {}),
          ...(seedItem.mrp !== undefined ? { mrp: seedItem.mrp } : {}),
          ...(seedItem.discountPercent !== undefined ? { discountPercent: seedItem.discountPercent } : {}),
          ...(seedItem.isPreOrder !== undefined ? { isPreOrder: seedItem.isPreOrder } : {}),
          ...(seedItem.isPreOrder ? { price: seedItem.price, name: seedItem.name, description: seedItem.description } : {}),
        };
      });
      const merged = [...updatedExisting, ...newFromSeed];
      await redis.set('products', merged);
      await redis.set('products_csv_catalog_v9', true);
      return merged;
    }
  }
  return products;
}

async function saveProductsToFile(products: Product[]): Promise<void> {
  await saveCollection('products', PRODUCTS_FILE, products);
}

// --- Hamper Boxes File Helper ---
const DEFAULT_HAMPER_BOXES: HamperBoxTier[] = [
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

async function ensureHamperBoxesFile(): Promise<HamperBoxTier[]> {
  return loadCollection<HamperBoxTier>('hamper_boxes', HAMPER_BOXES_FILE, DEFAULT_HAMPER_BOXES);
}

async function saveHamperBoxesToFile(boxes: HamperBoxTier[]): Promise<void> {
  await saveCollection('hamper_boxes', HAMPER_BOXES_FILE, boxes);
}

const adminStore: AdminUser = {
  email: process.env.ADMIN_EMAIL || 'sahaybhoomi6@gmail.com',
  passwordHash: process.env.ADMIN_INITIAL_PASSWORD || 'password123',
};

// --- Product CRUD ---
export const fetchAllProducts = async (): Promise<Product[]> => {
  return await ensureProductsFile();
};

export const fetchProductBySlug = async (slug: string): Promise<Product | null> => {
  const products = await ensureProductsFile();
  return products.find((p) => p.slug === slug) || null;
};

export const fetchProductById = async (id: number): Promise<Product | null> => {
  const products = await ensureProductsFile();
  return products.find((p) => p.id === id) || null;
};

export const fetchHamperEligibleProducts = async (): Promise<Product[]> => {
  const products = await ensureProductsFile();
  return products.filter((p) => p.hamperEligible === true || p.category === 'Hampers');
};

export const createProduct = async (data: Omit<Product, 'id'>): Promise<Product> => {
  const products = await ensureProductsFile();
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
  await saveProductsToFile(products);
  return newProduct;
};

export const updateProduct = async (id: number, data: Partial<Omit<Product, 'id'>>): Promise<Product | null> => {
  const products = await ensureProductsFile();
  const index = products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = products[index];
  const updated: Product = {
    ...existing,
    ...data,
    images: data.images || (data.imageUrl ? [data.imageUrl] : existing.images),
  };

  products[index] = updated;
  await saveProductsToFile(products);
  return updated;
};

export const deleteProduct = async (id: number): Promise<boolean> => {
  const products = await ensureProductsFile();
  const initialLength = products.length;
  const filtered = products.filter((p) => p.id !== id);

  if (filtered.length < initialLength) {
    await saveProductsToFile(filtered);
    return true;
  }
  return false;
};

// --- Hamper Box CRUD ---
export const fetchAllHamperBoxes = async (): Promise<HamperBoxTier[]> => {
  return await ensureHamperBoxesFile();
};

export const fetchHamperBoxById = async (id: number): Promise<HamperBoxTier | null> => {
  const boxes = await ensureHamperBoxesFile();
  return boxes.find((b) => b.id === id) || null;
};

export const createHamperBox = async (data: Omit<HamperBoxTier, 'id'>): Promise<HamperBoxTier> => {
  const boxes = await ensureHamperBoxesFile();
  const newId = boxes.length > 0 ? Math.max(...boxes.map((b) => b.id)) + 1 : 1;
  const newBox: HamperBoxTier = {
    id: newId,
    ...data,
    slug: data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''),
  };

  boxes.push(newBox);
  await saveHamperBoxesToFile(boxes);
  return newBox;
};

export const updateHamperBox = async (id: number, data: Partial<Omit<HamperBoxTier, 'id'>>): Promise<HamperBoxTier | null> => {
  const boxes = await ensureHamperBoxesFile();
  const index = boxes.findIndex((b) => b.id === id);
  if (index === -1) return null;

  const updated: HamperBoxTier = {
    ...boxes[index],
    ...data,
  };

  boxes[index] = updated;
  await saveHamperBoxesToFile(boxes);
  return updated;
};

export const deleteHamperBox = async (id: number): Promise<boolean> => {
  const boxes = await ensureHamperBoxesFile();
  const initialLength = boxes.length;
  const filtered = boxes.filter((b) => b.id !== id);

  if (filtered.length < initialLength) {
    await saveHamperBoxesToFile(filtered);
    return true;
  }
  return false;
};

// Admin authentication
export const verifyAdminCredentials = async (email: string, password: string): Promise<boolean> => {
  return email.toLowerCase() === adminStore.email.toLowerCase() && password === adminStore.passwordHash;
};
