import { create } from 'zustand';
import { Product, ProductFilters, PaginationInfo } from '../types';
import productService from '../services/productService';

interface ProductStore {
  // Estado
  products: Product[];
  loading: boolean;
  error: string | null;
  pagination: PaginationInfo | null;
  filters: ProductFilters;
  categories: string[];

  // Acciones
  fetchProducts: (filters?: ProductFilters) => Promise<void>;
  fetchProductById: (id: string) => Promise<Product | null>;
  fetchCategories: () => Promise<void>;
  setFilters: (filters: ProductFilters) => void;
  setPage: (page: number) => void;
  createProduct: (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  clearError: () => void;
}

export const useProductStore = create<ProductStore>((set: any) => ({
  // Estado inicial
  products: [],
  loading: false,
  error: null,
  pagination: null,
  filters: { page: 1, limit: 10 },
  categories: [],

  // Obtener productos
  fetchProducts: async (filters?: ProductFilters) => {
    set({ loading: true, error: null });
    try {
      const { data, pagination } = await productService.getProducts(filters);
      set({
        products: data,
        pagination,
        filters: filters || { page: 1, limit: 10 },
      });
    } catch (error: any) {
      set({ error: error.message || 'Error al obtener productos' });
    } finally {
      set({ loading: false });
    }
  },

  // Obtener producto por ID
  fetchProductById: async (id: string) => {
    set({ loading: true, error: null });
    try {
      const product = await productService.getProductById(id);
      return product;
    } catch (error: any) {
      set({ error: error.message || 'Error al obtener producto' });
      return null;
    } finally {
      set({ loading: false });
    }
  },

  // Obtener categorías
  fetchCategories: async () => {
    try {
      const categories = await productService.getCategories();
      set({ categories });
    } catch (error: any) {
      console.error('Error fetching categories:', error);
    }
  },

  // Actualizar filtros
  setFilters: (filters: ProductFilters) => {
    set({ filters });
  },

  // Cambiar página
  setPage: (page: number) => {
    set((state: any) => ({
      filters: { ...state.filters, page },
    }));
  },

  // Crear producto
  createProduct: async (product: any) => {
    set({ loading: true, error: null });
    try {
      await productService.createProduct(product);
      // Recargar productos
      const state = useProductStore.getState();
      await state.fetchProducts(state.filters);
    } catch (error: any) {
      set({ error: error.message || 'Error al crear producto' });
    } finally {
      set({ loading: false });
    }
  },

  // Actualizar producto
  updateProduct: async (id: string, product: Partial<Product>) => {
    set({ loading: true, error: null });
    try {
      await productService.updateProduct(id, product);
      // Recargar productos
      const state = useProductStore.getState();
      await state.fetchProducts(state.filters);
    } catch (error: any) {
      set({ error: error.message || 'Error al actualizar producto' });
    } finally {
      set({ loading: false });
    }
  },

  // Eliminar producto
  deleteProduct: async (id: string) => {
    set({ loading: true, error: null });
    try {
      await productService.deleteProduct(id);
      // Recargar productos
      const state = useProductStore.getState();
      await state.fetchProducts(state.filters);
    } catch (error: any) {
      set({ error: error.message || 'Error al eliminar producto' });
    } finally {
      set({ loading: false });
    }
  },

  // Limpiar error
  clearError: () => {
    set({ error: null });
  },
}));
