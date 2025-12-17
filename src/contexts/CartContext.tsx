'use client';

/**
 * Cart Context
 * 
 * Manages shopping cart state for the POS system.
 * Handles adding/removing items, quantity updates, and calculations.
 */

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CartItem, Product } from '@/types/types';
import { calculateTax, calculateTotal } from '@/lib/helpers';

interface CartContextType {
    cartItems: CartItem[];
    addToCart: (product: Product, quantity?: number) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    getCartItemCount: () => number;
    getSubtotal: () => number;
    getTax: () => number;
    getTotal: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [cartItems, setCartItems] = useState<CartItem[]>([]);

    const addToCart = (product: Product, quantity: number = 1) => {
        setCartItems(prev => {
            // Check if product already in cart
            const existingItem = prev.find(item => item.product.id === product.id);

            if (existingItem) {
                // Update quantity if already exists
                return prev.map(item =>
                    item.product.id === product.id
                        ? { ...item, quantity: item.quantity + quantity }
                        : item
                );
            } else {
                // Add new item
                return [...prev, { product, quantity }];
            }
        });
    };

    const removeFromCart = (productId: string) => {
        setCartItems(prev => prev.filter(item => item.product.id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(productId);
            return;
        }

        setCartItems(prev =>
            prev.map(item =>
                item.product.id === productId ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const getCartItemCount = (): number => {
        return cartItems.reduce((total, item) => total + item.quantity, 0);
    };

    const getSubtotal = (): number => {
        return cartItems.reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
        );
    };

    const getTax = (): number => {
        return calculateTax(getSubtotal());
    };

    const getTotal = (): number => {
        return calculateTotal(getSubtotal());
    };

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartItemCount,
                getSubtotal,
                getTax,
                getTotal,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
