import axios, { AxiosInstance } from 'axios';
import { Product, ProductFilters, ApiResponse } from '../types';

const API_URL: string = (import.meta.env.VITE_API_URL as string) || 'http://localhost:3000';

class ProductService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: `${API_URL}/api`,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para agregar token de autenticación en requests de admin
    this.api.interceptors.request.use((config) => {
      const adminToken = localStorage.getItem('adminToken');
      console.log('📤 Request interceptor:', {
        method: config.method,
        token: adminToken ? '✓ Presente' : '✗ No encontrado',
        url: config.url
      });
      if (adminToken && (config.method === 'post' || config.method === 'put' || config.method === 'delete')) {
        config.headers.Authorization = `Bearer ${adminToken}`;
        console.log('🔐 Token agregado al header:', `Bearer ${adminToken.slice(0, 10)}...`);
      }
      return config;
    });

    // Interceptor para manejar errores
    this.api.interceptors.response.use(
      (response: any) => response,
      (error: any) => {
        console.error('API Error:', error.response?.data || error.message);
        return Promise.reject(error);
      }
    );
  }

  // Obtener todos los productos
  async getProducts(filters?: ProductFilters): Promise<{ data: Product[]; pagination: any }> {
    try {
      const params = {
        page: filters?.page || 1,
        limit: filters?.limit || 10,
        ...(filters?.category && { category: filters.category }),
        ...(filters?.search && { search: filters.search }),
        ...(filters?.minPrice !== undefined && { minPrice: filters.minPrice }),
        ...(filters?.maxPrice !== undefined && { maxPrice: filters.maxPrice }),
        ...(filters?.available !== undefined && { available: filters.available }),
        ...(filters?.sortBy && { sortBy: filters.sortBy }),
        ...(filters?.sortOrder && { sortOrder: filters.sortOrder }),
      };

      const response = await this.api.get<ApiResponse<Product[]>>('/products', { params });
      return {
        data: response.data.data,
        pagination: response.data.pagination,
      };
    } catch (error) {
      throw error;
    }
  }

  // Obtener un producto por ID
  async getProductById(id: string): Promise<Product> {
    try {
      const response = await this.api.get<ApiResponse<Product>>(`/products/${id}`);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  // Crear producto (admin)
  async createProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<Product> {
    try {
      const response = await this.api.post<ApiResponse<Product>>('/products', product);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  // Actualizar producto (admin)
  async updateProduct(id: string, product: Partial<Product>): Promise<Product> {
    try {
      const response = await this.api.put<ApiResponse<Product>>(`/products/${id}`, product);
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  // Eliminar producto (admin)
  async deleteProduct(id: string): Promise<void> {
    try {
      await this.api.delete(`/products/${id}`);
    } catch (error) {
      throw error;
    }
  }

  // Obtener categorías
  async getCategories(): Promise<string[]> {
    try {
      const response = await this.api.get<ApiResponse<string[]>>('/products/categories');
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }

  // Obtener estadísticas
  async getStats(): Promise<any> {
    try {
      const response = await this.api.get('/products/stats');
      return response.data.data;
    } catch (error) {
      throw error;
    }
  }
}

export default new ProductService();
