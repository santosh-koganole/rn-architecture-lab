import { create } from "zustand";

import { PRODUCTS, type Product } from "../data/products";

interface ProductState {
  products: Product[];

  updateProduct: (id: string, updates: Partial<Product>) => void;

  getProductById: (id: string) => Product | undefined;
}

export const useProductStore = create<ProductState>((set, get) => ({
  // Initial state
  products: PRODUCTS,

  // Update an existing product
  updateProduct: (id, updates) =>
    set((state) => ({
      products: state.products.map((product) =>
        product.id === id ? { ...product, ...updates } : product,
      ),
    })),

  // Get product by ID
  getProductById: (id) => get().products.find((product) => product.id === id),
}));
