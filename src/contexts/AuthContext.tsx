'use client';

/**
 * Authentication Context
 * 
 * Manages user authentication state using Google OAuth
 * and persists session to LocalStorage (client-side only).
 * 
 * SECURITY NOTE: This is frontend-only authentication.
 * The token is stored in LocalStorage and can be accessed/modified
 * via browser DevTools. NOT suitable for production use.
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '@/types/types';
import { saveUser, getUser, clearUser } from '@/lib/storage';
import { jwtDecode } from 'jwt-decode';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (credential: string) => void;
    logout: () => void;
    setUserRole: (role: 'admin' | 'cashier') => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface GoogleJwtPayload {
    email: string;
    name: string;
    picture: string;
    sub: string;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // Load user from LocalStorage on mount
    useEffect(() => {
        const savedUser = getUser();
        if (savedUser) {
            setUser(savedUser);
        }
        setIsLoading(false);
    }, []);

    const login = (credential: string) => {
        try {
            // Decode the JWT token from Google
            const decoded = jwtDecode<GoogleJwtPayload>(credential);

            // Create user object (role will be set later)
            const newUser: User = {
                token: credential,
                name: decoded.name,
                email: decoded.email,
                picture: decoded.picture,
                role: 'cashier', // Default role, user will select later
                loginTime: new Date().toISOString(),
            };

            setUser(newUser);
            saveUser(newUser);
        } catch (error) {
            console.error('Error decoding Google credential:', error);
        }
    };

    const setUserRole = (role: 'admin' | 'cashier') => {
        if (user) {
            const updatedUser = { ...user, role };
            setUser(updatedUser);
            saveUser(updatedUser);
        }
    };

    const logout = () => {
        setUser(null);
        clearUser();
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, setUserRole }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
