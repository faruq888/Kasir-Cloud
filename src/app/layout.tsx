import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProductsProvider } from '@/contexts/ProductsContext';
import { CartProvider } from '@/contexts/CartContext';
import { TransactionProvider } from '@/contexts/TransactionContext';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "POS Cashier - Point of Sale System",
  description: "Modern Point of Sale system with Google OAuth authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '';

  return (
    <html lang="en">
      <body className={inter.className}>
        <GoogleOAuthProvider clientId={googleClientId}>
          <AuthProvider>
            <ProductsProvider>
              <CartProvider>
                <TransactionProvider>
                  {children}
                </TransactionProvider>
              </CartProvider>
            </ProductsProvider>
          </AuthProvider>
        </GoogleOAuthProvider>
      </body>
    </html>
  );
}
