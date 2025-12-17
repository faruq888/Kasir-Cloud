/**
 * LocalStorage Utility Functions
 * 
 * This module provides centralized access to browser LocalStorage
 * for storing user authentication data, products, and transactions.
 * 
 * IMPORTANT: All data is stored client-side and can be accessed/modified
 * via browser DevTools. This is NOT secure for production use.
 */

import { User, Product, Transaction } from '@/types/types';

// Storage keys
const STORAGE_KEYS = {
    USER: 'pos_user',
    PRODUCTS: 'pos_products',
    TRANSACTIONS: 'pos_transactions',
} as const;

// ========================================
// USER STORAGE
// ========================================

export const saveUser = (user: User): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } catch (error) {
        console.error('Error saving user to LocalStorage:', error);
    }
};

export const getUser = (): User | null => {
    try {
        const userStr = localStorage.getItem(STORAGE_KEYS.USER);
        return userStr ? JSON.parse(userStr) : null;
    } catch (error) {
        console.error('Error getting user from LocalStorage:', error);
        return null;
    }
};

export const clearUser = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEYS.USER);
    } catch (error) {
        console.error('Error clearing user from LocalStorage:', error);
    }
};

// ========================================
// PRODUCTS STORAGE
// ========================================

export const saveProducts = (products: Product[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch (error) {
        console.error('Error saving products to LocalStorage:', error);
    }
};

export const getProducts = (): Product[] => {
    try {
        const productsStr = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
        return productsStr ? JSON.parse(productsStr) : [];
    } catch (error) {
        console.error('Error getting products from LocalStorage:', error);
        return [];
    }
};

// ========================================
// TRANSACTIONS STORAGE
// ========================================

export const saveTransactions = (transactions: Transaction[]): void => {
    try {
        localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    } catch (error) {
        console.error('Error saving transactions to LocalStorage:', error);
    }
};

export const getTransactions = (): Transaction[] => {
    try {
        const transactionsStr = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
        return transactionsStr ? JSON.parse(transactionsStr) : [];
    } catch (error) {
        console.error('Error getting transactions from LocalStorage:', error);
        return [];
    }
};

// ========================================
// UTILITY FUNCTIONS
// ========================================

/**
 * Clear all POS-related data from LocalStorage
 * Useful for logout or data reset
 */
export const clearAllData = (): void => {
    try {
        clearUser();
        // Optionally keep products and transactions
        // localStorage.removeItem(STORAGE_KEYS.PRODUCTS);
        // localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
    } catch (error) {
        console.error('Error clearing all data from LocalStorage:', error);
    }
};

/**
 * Check if LocalStorage is available
 */
export const isLocalStorageAvailable = (): boolean => {
    try {
        const test = '__localStorage_test__';
        localStorage.setItem(test, test);
        localStorage.removeItem(test);
        return true;
    } catch (e) {
        return false;
    }
};
