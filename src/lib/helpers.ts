/**
 * Helper Utility Functions
 * 
 * Common utility functions used throughout the application
 * for formatting, calculations, and ID generation.
 */

// ========================================
// ID GENERATION
// ========================================

/**
 * Generate a unique ID using timestamp and random string
 */
export const generateId = (): string => {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Generate a formatted transaction number
 * Format: TRX-YYYYMMDD-XXXX
 * Example: TRX-20231217-0001
 */
export const generateTransactionNumber = (): string => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0');

    return `TRX-${year}${month}${day}-${random}`;
};

// ========================================
// FORMATTING
// ========================================

/**
 * Format number as Indonesian Rupiah currency
 * @param amount - The amount to format
 * @returns Formatted currency string (e.g., "Rp 10.000")
 */
export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

/**
 * Format date for display
 * @param dateString - ISO date string or Date object
 * @returns Formatted date string (e.g., "17 Des 2023, 14:30")
 */
export const formatDate = (dateString: string | Date): string => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

    return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
};

/**
 * Format date for display (date only, no time)
 */
export const formatDateOnly = (dateString: string | Date): string => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

    return new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
    }).format(date);
};

/**
 * Format time only
 */
export const formatTime = (dateString: string | Date): string => {
    const date = typeof dateString === 'string' ? new Date(dateString) : dateString;

    return new Intl.DateTimeFormat('id-ID', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
    }).format(date);
};

// ========================================
// CALCULATIONS
// ========================================

/**
 * Calculate tax amount (default 10%)
 * @param subtotal - Subtotal amount before tax
 * @param taxRate - Tax rate as decimal (default 0.1 for 10%)
 * @returns Tax amount
 */
export const calculateTax = (subtotal: number, taxRate: number = 0.1): number => {
    return Math.round(subtotal * taxRate);
};

/**
 * Calculate total with tax
 */
export const calculateTotal = (subtotal: number, taxRate: number = 0.1): number => {
    return subtotal + calculateTax(subtotal, taxRate);
};

/**
 * Calculate change
 */
export const calculateChange = (total: number, amountPaid: number): number => {
    return Math.max(0, amountPaid - total);
};

// ========================================
// VALIDATION
// ========================================

/**
 * Validate if a string is a valid email
 */
export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

/**
 * Validate if a number is positive
 */
export const isPositiveNumber = (value: number): boolean => {
    return typeof value === 'number' && value > 0 && !isNaN(value);
};

/**
 * Validate if stock is sufficient
 */
export const hasEnoughStock = (available: number, required: number): boolean => {
    return available >= required;
};

// ========================================
// STRING HELPERS
// ========================================

/**
 * Truncate string to specified length
 */
export const truncate = (str: string, maxLength: number): string => {
    if (str.length <= maxLength) return str;
    return str.substring(0, maxLength) + '...';
};

/**
 * Capitalize first letter of string
 */
export const capitalize = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// ========================================
// DATE HELPERS
// ========================================

/**
 * Check if a date is today
 */
export const isToday = (date: Date | string): boolean => {
    const checkDate = typeof date === 'string' ? new Date(date) : date;
    const today = new Date();

    return (
        checkDate.getDate() === today.getDate() &&
        checkDate.getMonth() === today.getMonth() &&
        checkDate.getFullYear() === today.getFullYear()
    );
};

/**
 * Check if a date is within a date range
 */
export const isWithinDateRange = (
    date: Date | string,
    startDate: Date,
    endDate: Date
): boolean => {
    const checkDate = typeof date === 'string' ? new Date(date) : date;
    return checkDate >= startDate && checkDate <= endDate;
};
