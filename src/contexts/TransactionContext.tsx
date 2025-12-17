'use client';

/**
 * Transactions Context
 * 
 * Manages transaction history and saves to LocalStorage.
 * Provides functions for creating transactions and generating reports.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, TransactionItem, CartItem } from '@/types/types';
import { saveTransactions, getTransactions } from '@/lib/storage';
import { generateId, generateTransactionNumber, calculateTax, calculateTotal } from '@/lib/helpers';

interface TransactionContextType {
    transactions: Transaction[];
    createTransaction: (
        items: CartItem[],
        amountPaid: number,
        paymentMethod: 'cash' | 'card',
        cashierName: string,
        cashierEmail: string
    ) => Transaction;
    getTransactionById: (id: string) => Transaction | undefined;
    getTodayTransactions: () => Transaction[];
    getTodaySales: () => number;
    getTransactionsByDateRange: (startDate: Date, endDate: Date) => Transaction[];
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

export function TransactionProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    // Load transactions from LocalStorage on mount
    useEffect(() => {
        const savedTransactions = getTransactions();
        setTransactions(savedTransactions);
        setIsInitialized(true);
    }, []);

    // Save to LocalStorage whenever transactions change
    useEffect(() => {
        if (isInitialized) {
            saveTransactions(transactions);
        }
    }, [transactions, isInitialized]);

    const createTransaction = (
        items: CartItem[],
        amountPaid: number,
        paymentMethod: 'cash' | 'card',
        cashierName: string,
        cashierEmail: string
    ): Transaction => {
        // Convert cart items to transaction items
        const transactionItems: TransactionItem[] = items.map(item => ({
            productId: item.product.id,
            productName: item.product.name,
            quantity: item.quantity,
            price: item.product.price,
            subtotal: item.product.price * item.quantity,
        }));

        // Calculate totals
        const subtotal = transactionItems.reduce((sum, item) => sum + item.subtotal, 0);
        const tax = calculateTax(subtotal);
        const total = calculateTotal(subtotal);
        const change = Math.max(0, amountPaid - total);

        // Create transaction
        const newTransaction: Transaction = {
            id: generateId(),
            transactionNumber: generateTransactionNumber(),
            items: transactionItems,
            subtotal,
            tax,
            total,
            amountPaid,
            change,
            paymentMethod,
            cashierName,
            cashierEmail,
            createdAt: new Date().toISOString(),
        };

        // Add to transactions list
        setTransactions(prev => [newTransaction, ...prev]);

        return newTransaction;
    };

    const getTransactionById = (id: string): Transaction | undefined => {
        return transactions.find(t => t.id === id);
    };

    const getTodayTransactions = (): Transaction[] => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        return transactions.filter(t => {
            const transactionDate = new Date(t.createdAt);
            transactionDate.setHours(0, 0, 0, 0);
            return transactionDate.getTime() === today.getTime();
        });
    };

    const getTodaySales = (): number => {
        return getTodayTransactions().reduce((sum, t) => sum + t.total, 0);
    };

    const getTransactionsByDateRange = (startDate: Date, endDate: Date): Transaction[] => {
        return transactions.filter(t => {
            const transactionDate = new Date(t.createdAt);
            return transactionDate >= startDate && transactionDate <= endDate;
        });
    };

    return (
        <TransactionContext.Provider
            value={{
                transactions,
                createTransaction,
                getTransactionById,
                getTodayTransactions,
                getTodaySales,
                getTransactionsByDateRange,
            }}
        >
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
}
