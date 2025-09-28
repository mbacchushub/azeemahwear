import api from './woocommerce';

export interface WooCommerceProduct {
  id: number;
  name: string;
  price: string;
  regular_price: string;
  sale_price: string;
  description: string;
  short_description: string;
  images: Array<{
    id: number;
    src: string;
    alt: string;
  }>;
  categories: Array<{
    id: number;
    name: string;
    slug: string;
  }>;
  attributes: Array<{
    id: number;
    name: string;
    options: string[];
  }>;
  stock_status: string;
  stock_quantity: number;
  slug: string;
}

export async function getProducts(params?: {
  per_page?: number;
  page?: number;
  category?: string;
  search?: string;
  status?: string;
}): Promise<WooCommerceProduct[]> {
  try {
    const response = await api.get("/products", {
      params: {
        per_page: 20,
        status: 'publish',
        ...params
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getProduct(id: string): Promise<WooCommerceProduct | null> {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

export async function getProductCategories() {
  try {
    const response = await api.get("/products/categories", {
      params: {
        per_page: 100
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}

export async function searchProducts(query: string, limit = 10): Promise<WooCommerceProduct[]> {
  try {
    const response = await api.get("/products", {
      params: {
        search: query,
        per_page: limit,
        status: 'publish'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error searching products:', error);
    return [];
  }
}
