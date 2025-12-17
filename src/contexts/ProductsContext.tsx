'use client';

/**
 * Products Context
 * 
 * Manages product CRUD operations and syncs with LocalStorage.
 * Products are stored client-side and persist across sessions.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Product, ProductFormData } from '@/types/types';
import { saveProducts, getProducts } from '@/lib/storage';
import { generateId } from '@/lib/helpers';
import { sampleProducts } from '@/lib/sampleData';

interface ProductsContextType {
    products: Product[];
    addProduct: (data: ProductFormData) => void;
    updateProduct: (id: string, data: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    getProductById: (id: string) => Product | undefined;
    searchProducts: (query: string) => Product[];
    filterByCategory: (category: string) => Product[];
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export function ProductsProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load products from LocalStorage on mount
    useEffect(() => {
        const savedProducts = getProducts();

        // If no products exist, initialize with sample data
        if (savedProducts.length === 0) {
            setProducts(sampleProducts);
            saveProducts(sampleProducts);
        } else {
            setProducts(savedProducts);
        }

        setIsInitialized(true);
    }, []);

    // Save to LocalStorage whenever products change
    useEffect(() => {
        if (isInitialized) {
            saveProducts(products);
        }
    }, [products, isInitialized]);

    const addProduct = (data: ProductFormData) => {
        const newProduct: Product = {
            id: generateId(),
            ...data,
            isActive: true,
            createdAt: new Date().toISOString(),
        };

        setProducts(prev => [...prev, newProduct]);
    };

    const updateProduct = (id: string, data: Partial<Product>) => {
        setProducts(prev =>
            prev.map(product =>
                product.id === id ? { ...product, ...data } : product
            )
        );
    };

    const deleteProduct = (id: string) => {
        // Soft delete: mark as inactive instead of removing
        setProducts(prev =>
            prev.map(product =>
                product.id === id ? { ...product, isActive: false } : product
            )
        );
    };

    const getProductById = (id: string): Product | undefined => {
        return products.find(p => p.id === id);
    };

    const searchProducts = (query: string): Product[] => {
        const lowerQuery = query.toLowerCase();
        return products.filter(
            p =>
                p.isActive &&
                (p.name.toLowerCase().includes(lowerQuery) ||
                    p.description.toLowerCase().includes(lowerQuery) ||
                    p.sku.toLowerCase().includes(lowerQuery))
        );
    };

    const filterByCategory = (category: string): Product[] => {
        if (!category) return products.filter(p => p.isActive);
        return products.filter(p => p.isActive && p.category === category);
    };

    return (
        <ProductsContext.Provider
            value={{
                products,
                addProduct,
                updateProduct,
                deleteProduct,
                getProductById,
                searchProducts,
                filterByCategory,
            }}
        >
            {children}
        </ProductsContext.Provider>
    );
}

export function useProducts() {
    const context = useContext(ProductsContext);
    if (context === undefined) {
        throw new Error('useProducts must be used within a ProductsProvider');
    }
    return context;
}
