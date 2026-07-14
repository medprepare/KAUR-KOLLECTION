import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from './data';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from './api';

interface ProductContextType {
  products: Product[];
  loading: boolean;
  addProduct: (product: Omit<Product, 'id'>) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  bulkDeleteProducts: (ids: string[]) => Promise<void>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<void>;
  refreshProducts: () => Promise<void>;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const refreshProducts = async () => {
    try {
      setLoading(true);
      const response = await apiRequest('GET', '/api/products');
      const data = await response.json();
      const productsWithNumericPrice = data.map((p: any) => ({
        ...p,
        price: parseFloat(p.price),
      }));
      setProducts(productsWithNumericPrice);
    } catch (error) {
      console.error('Failed to load products:', error);
      toast({
        title: "Error",
        description: "Failed to load products from server. Using cached data.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshProducts();
  }, []);

  const addProduct = async (productData: Omit<Product, 'id'>) => {
    try {
      const apiData = {
        ...productData,
        price: String(productData.price),
      };
      const response = await apiRequest('POST', '/api/products', apiData);
      const newProduct = await response.json();
      const productWithNumericPrice = {
        ...newProduct,
        price: parseFloat(newProduct.price),
      };
      setProducts(prev => [productWithNumericPrice, ...prev]);
      toast({
        title: "Product Added",
        description: `${newProduct.title} has been added to the catalog.`,
      });
    } catch (error: any) {
      console.error('Failed to add product:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to add product",
        variant: "destructive"
      });
      throw error;
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      await apiRequest('DELETE', `/api/products/${id}`);
      setProducts(prev => prev.filter(p => p.id !== id));
      toast({
        title: "Product Deleted",
        description: "Product has been removed from the catalog.",
        variant: "destructive"
      });
    } catch (error: any) {
      console.error('Failed to delete product:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete product",
        variant: "destructive"
      });
      throw error;
    }
  };

  const bulkDeleteProducts = async (ids: string[]) => {
    try {
      await Promise.all(ids.map(id => apiRequest('DELETE', `/api/products/${id}`)));
      setProducts(prev => prev.filter(p => !ids.includes(p.id)));
      toast({
        title: "Products Deleted",
        description: `${ids.length} product(s) have been removed from the catalog.`,
        variant: "destructive"
      });
    } catch (error: any) {
      console.error('Failed to delete products:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to delete some products",
        variant: "destructive"
      });
      throw error;
    }
  };

  const updateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const apiUpdates = updates.price !== undefined 
        ? { ...updates, price: String(updates.price) }
        : updates;
      const response = await apiRequest('PATCH', `/api/products/${id}`, apiUpdates);
      const updated = await response.json();
      const updatedWithNumericPrice = {
        ...updated,
        price: parseFloat(updated.price),
      };
      setProducts(prev => prev.map(p => p.id === id ? updatedWithNumericPrice : p));
      toast({
        title: "Product Updated",
        description: "Changes have been saved.",
      });
    } catch (error: any) {
      console.error('Failed to update product:', error);
      toast({
        title: "Error",
        description: error.message || "Failed to update product",
        variant: "destructive"
      });
      throw error;
    }
  };

  return (
    <ProductContext.Provider value={{ products, loading, addProduct, deleteProduct, bulkDeleteProducts, updateProduct, refreshProducts }}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProducts must be used within a ProductProvider');
  return context;
}
