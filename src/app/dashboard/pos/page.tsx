'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import { useProducts } from '@/contexts/ProductsContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { useAuth } from '@/contexts/AuthContext';
import { formatCurrency } from '@/lib/helpers';
import { Product } from '@/types/types';

export default function POSPage() {
    const { user } = useAuth();
    const { products, searchProducts, filterByCategory } = useProducts();
    const { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, getSubtotal, getTax, getTotal } = useCart();
    const { createTransaction } = useTransactions();

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [showCheckout, setShowCheckout] = useState(false);
    const [showReceipt, setShowReceipt] = useState(false);
    const [currentReceipt, setCurrentReceipt] = useState<any>(null);

    const activeProducts = products.filter(p => p.isActive);
    const categories = [...new Set(activeProducts.map(p => p.category))];

    const filteredProducts = searchQuery
        ? searchProducts(searchQuery)
        : selectedCategory
            ? filterByCategory(selectedCategory)
            : activeProducts;

    const handleCheckout = (amountPaid: number, paymentMethod: 'cash' | 'card') => {
        const total = getTotal();
        if (amountPaid < total) {
            alert('Jumlah bayar kurang!');
            return;
        }

        const transaction = createTransaction(
            cartItems,
            amountPaid,
            paymentMethod,
            user?.name || '',
            user?.email || ''
        );

        setCurrentReceipt(transaction);
        setShowCheckout(false);
        setShowReceipt(true);
        clearCart();
    };

    return (
        <div className="h-screen flex flex-col bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4">
                <h1 className="text-2xl font-bold text-gray-800">POS Kasir</h1>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Products Section */}
                <div className="flex-1 p-6 overflow-auto">
                    {/* Search and Filters */}
                    <div className="mb-6 flex gap-4">
                        <input
                            type="text"
                            placeholder="Cari produk..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                        <select
                            value={selectedCategory}
                            onChange={(e) => setSelectedCategory(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                        >
                            <option value="">Semua Kategori</option>
                            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                        </select>
                    </div>

                    {/* Product Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                        {filteredProducts.map((product) => (
                            <div key={product.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex flex-col h-full">
                                {/* Image Placeholder */}
                                <div className="w-full h-40 bg-pink-50 rounded-lg mb-4 flex items-center justify-center relative overflow-hidden group">
                                    <div className="transform transition-transform group-hover:scale-110 duration-300">
                                        <svg width="60" height="60" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M16 11V7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7V11M5 9H19L20 21H4L5 9Z" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                            <path d="M10 11H14" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    {/* Shopping Bag Icon Overlay (Optional decoration) */}
                                    <div className="absolute -bottom-4 -right-4 w-12 h-12 bg-pink-100 rounded-full opacity-50 blur-xl"></div>
                                </div>

                                <div className="flex-1 flex flex-col">
                                    {/* Product Name */}
                                    <h3 className="font-bold text-gray-900 text-lg leading-tight mb-1 line-clamp-2">
                                        {product.name}
                                    </h3>

                                    {/* Category */}
                                    <p className="text-gray-500 text-sm mb-3 font-medium">
                                        {product.category}
                                    </p>

                                    {/* Price and Stock */}
                                    <div className="flex items-center justify-between mb-4 mt-auto">
                                        <span className="text-lg font-bold text-purple-600">
                                            {formatCurrency(product.price)}
                                        </span>
                                        <span className={`text-xs px-2 py-1 rounded font-medium ${product.stock < 10
                                                ? 'bg-red-100 text-red-600'
                                                : 'bg-green-100 text-green-600'
                                            }`}>
                                            Stok: {product.stock}
                                        </span>
                                    </div>

                                    {/* Add Button */}
                                    <button
                                        onClick={() => addToCart(product)}
                                        disabled={product.stock === 0}
                                        className="w-full py-2.5 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-medium rounded-lg transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
                                    >
                                        {product.stock === 0 ? 'Habis' : 'Tambah'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Cart Section */}
                <div className="w-96 bg-white border-l border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-200">
                        <h2 className="text-xl font-bold text-gray-800">Keranjang</h2>
                    </div>

                    <div className="flex-1 p-4 overflow-auto">
                        {cartItems.length === 0 ? (
                            <div className="text-center text-gray-500 py-8">
                                <p>Keranjang kosong</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {cartItems.map((item) => (
                                    <div key={item.product.id} className="bg-gray-50 p-3 rounded-lg">
                                        <div className="flex justify-between mb-2">
                                            <span className="font-medium text-gray-800">{item.product.name}</span>
                                            <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 hover:text-red-700">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                </svg>
                                            </button>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-2">
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                                                    className="w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-300"
                                                >
                                                    -
                                                </button>
                                                <span className="w-8 text-center font-medium">{item.quantity}</span>
                                                <button
                                                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                                                    className="w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-300"
                                                    disabled={item.quantity >= item.product.stock}
                                                >
                                                    +
                                                </button>
                                            </div>
                                            <span className="font-semibold text-purple-600">
                                                {formatCurrency(item.product.price * item.quantity)}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Totals */}
                    {cartItems.length > 0 && (
                        <div className="border-t border-gray-200 p-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Subtotal:</span>
                                <span className="font-medium">{formatCurrency(getSubtotal())}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-600">Pajak (10%):</span>
                                <span className="font-medium">{formatCurrency(getTax())}</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-2 border-t border-gray-300">
                                <span>Total:</span>
                                <span className="text-purple-600">{formatCurrency(getTotal())}</span>
                            </div>
                            <button
                                onClick={() => setShowCheckout(true)}
                                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all mt-4"
                            >
                                Checkout
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Checkout Modal */}
            {showCheckout && <CheckoutModal total={getTotal()} onCheckout={handleCheckout} onClose={() => setShowCheckout(false)} />}

            {/* Receipt Modal */}
            {showReceipt && currentReceipt && (
                <ReceiptModal transaction={currentReceipt} onClose={() => setShowReceipt(false)} />
            )}
        </div>
    );
}

function CheckoutModal({ total, onCheckout, onClose }: any) {
    const [amountPaid, setAmountPaid] = useState(total);
    const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card'>('cash');
    const change = Math.max(0, amountPaid - total);

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-4">Checkout</h2>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-2">Total Bayar</label>
                        <div className="text-3xl font-bold text-purple-600">{formatCurrency(total)}</div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium mb-2">Metode Pembayaran</label>
                        <div className="grid grid-cols-2 gap-2">
                            <button
                                onClick={() => setPaymentMethod('cash')}
                                className={`py-2 rounded-lg ${paymentMethod === 'cash' ? 'bg-purple-600 text-white' : 'bg-gray-100'}`}
                            >
                                Tunai
                            </button>
                            <button
                                onClick={() => setPaymentMethod('card')}
                                className={`py-2 rounded-lg ${paymentMethod === 'card' ? 'bg-purple-600 text-white' : 'bg-gray-100'}`}
                            >
                                Kartu
                            </button>
                        </div>
                    </div>
                    {paymentMethod === 'cash' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium mb-2">Jumlah Bayar</label>
                                <input
                                    type="number"
                                    value={amountPaid}
                                    onChange={(e) => setAmountPaid(Number(e.target.value))}
                                    className="w-full px-4 py-2 border rounded-lg"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-2">Kembalian</label>
                                <div className="text-2xl font-bold text-emerald-600">{formatCurrency(change)}</div>
                            </div>
                        </>
                    )}
                    <div className="flex gap-2 pt-4">
                        <button onClick={onClose} className="flex-1 py-2 border border-gray-300 rounded-lg">Batal</button>
                        <button
                            onClick={() => onCheckout(amountPaid, paymentMethod)}
                            className="flex-1 py-2 bg-emerald-600 text-white rounded-lg"
                        >
                            Konfirmasi
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function ReceiptModal({ transaction, onClose }: any) {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 no-print">
            <div className="bg-white rounded-xl p-6 w-full max-w-md max-h-[90vh] overflow-auto">
                <div className="print-area">
                    <div className="text-center mb-6">
                        <h2 className="text-2xl font-bold">POS Cashier</h2>
                        <p className="text-sm text-gray-600">Struk Pembelian</p>
                        <p className="text-xs text-gray-500 mt-2">{transaction.transactionNumber}</p>
                    </div>

                    <div className="border-t border-b border-gray-300 py-4 mb-4">
                        {transaction.items.map((item: any, idx: number) => (
                            <div key={idx} className="flex justify-between mb-2">
                                <div className="flex-1">
                                    <div className="font-medium">{item.productName}</div>
                                    <div className="text-sm text-gray-600">{item.quantity} x {formatCurrency(item.price)}</div>
                                </div>
                                <div className="font-semibold">{formatCurrency(item.subtotal)}</div>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between"><span>Subtotal:</span><span>{formatCurrency(transaction.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Pajak:</span><span>{formatCurrency(transaction.tax)}</span></div>
                        <div className="flex justify-between text-lg font-bold pt-2 border-t">
                            <span>Total:</span><span>{formatCurrency(transaction.total)}</span>
                        </div>
                        <div className="flex justify-between"><span>Bayar:</span><span>{formatCurrency(transaction.amountPaid)}</span></div>
                        <div className="flex justify-between text-emerald-600 font-semibold">
                            <span>Kembali:</span><span>{formatCurrency(transaction.change)}</span>
                        </div>
                    </div>

                    <div className="text-center text-sm text-gray-600 border-t pt-4">
                        <p>Terima kasih atas kunjungan Anda!</p>
                        <p className="text-xs mt-2">{new Date(transaction.createdAt).toLocaleString('id-ID')}</p>
                    </div>
                </div>

                <div className="flex gap-2 mt-6 no-print">
                    <button onClick={handlePrint} className="flex-1 py-2 bg-blue-600 text-white rounded-lg">
                        🖨️ Cetak
                    </button>
                    <button onClick={onClose} className="flex-1 py-2 border border-gray-300 rounded-lg">Tutup</button>
                </div>
            </div>
        </div>
    );
}
