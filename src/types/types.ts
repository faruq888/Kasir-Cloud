// ========================================
// USER AND AUTHENTICATION TYPES
// ========================================

export interface User {
    token: string;
    name: string;
    email: string;
    picture: string;
    role: 'admin' | 'cashier';
    loginTime: string;
}

// ========================================
// PRODUCT TYPES
// ========================================

export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    sku: string;
    category: string;
    isActive: boolean;
    createdAt: string;
    image?: string;
}

// ========================================
// CART TYPES
// ========================================

export interface CartItem {
    product: Product;
    quantity: number;
}

// ========================================
// TRANSACTION TYPES
// ========================================

export interface Transaction {
    id: string;
    transactionNumber: string;
    items: TransactionItem[];
    subtotal: number;
    tax: number;
    total: number;
    amountPaid: number;
    change: number;
    paymentMethod: 'cash' | 'card';
    cashierName: string;
    cashierEmail: string;
    createdAt: string;
}

export interface TransactionItem {
    productId: string;
    productName: string;
    quantity: number;
    price: number;
    subtotal: number;
}

// ========================================
// FORM TYPES
// ========================================

export interface ProductFormData {
    name: string;
    description: string;
    price: number;
    stock: number;
    sku: string;
    category: string;
    image?: string;
}

export interface CheckoutFormData {
    amountPaid: number;
    paymentMethod: 'cash' | 'card';
}
