'use client';

/**
 * Dashboard Home Page
 * 
 * Overview page showing today's sales, recent transactions,
 * and quick action buttons.
 */

import { useAuth } from '@/contexts/AuthContext';
import { useTransactions } from '@/contexts/TransactionContext';
import { useProducts } from '@/contexts/ProductsContext';
import { formatCurrency, formatDate } from '@/lib/helpers';
import Link from 'next/link';

export default function DashboardPage() {
    const { user } = useAuth();
    const { getTodayTransactions, getTodaySales } = useTransactions();
    const { products } = useProducts();

    const todayTransactions = getTodayTransactions();
    const todaySales = getTodaySales();
    const activeProducts = products.filter(p => p.isActive);
    const lowStockProducts = products.filter(p => p.isActive && p.stock < 10);

    return (
        <div className="p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">
                    Selamat Datang, {user?.name}! 👋
                </h1>
                <p className="text-gray-600">Ini adalah ringkasan aktivitas hari ini</p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Penjualan Hari Ini"
                    value={formatCurrency(todaySales)}
                    icon="💰"
                    color="from-emerald-500 to-teal-500"
                />
                <StatCard
                    title="Transaksi Hari Ini"
                    value={todayTransactions.length.toString()}
                    icon="🛒"
                    color="from-blue-500 to-cyan-500"
                />
                <StatCard
                    title="Total Produk Aktif"
                    value={activeProducts.length.toString()}
                    icon="📦"
                    color="from-purple-500 to-pink-500"
                />
                <StatCard
                    title="Stok Menipis"
                    value={lowStockProducts.length.toString()}
                    icon="⚠️"
                    color="from-amber-500 to-orange-500"
                    warning={lowStockProducts.length > 0}
                />
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-4">Aksi Cepat</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <QuickActionButton
                        href="/dashboard/pos"
                        title="Mulai Transaksi"
                        description="Buka POS kasir"
                        icon="🛒"
                        color="from-blue-500 to-cyan-500"
                    />
                    {user?.role === 'admin' && (
                        <QuickActionButton
                            href="/dashboard/products"
                            title="Kelola Produk"
                            description="Tambah/edit produk"
                            icon="📦"
                            color="from-purple-500 to-pink-500"
                        />
                    )}
                    <QuickActionButton
                        href="/dashboard/transactions"
                        title="Riwayat Transaksi"
                        description="Lihat semua transaksi"
                        icon="📊"
                        color="from-emerald-500 to-teal-500"
                    />
                </div>
            </div>

            {/* Recent Transactions */}
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">Transaksi Terbaru</h2>
                <div className="bg-white rounded-xl shadow-sm overflow-hidden">
                    {todayTransactions.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <p>Belum ada transaksi hari ini</p>
                            <Link
                                href="/dashboard/pos"
                                className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all"
                            >
                                Mulai Transaksi Pertama
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No. Transaksi</th>
                                        <th className="PX-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kasir</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                                        <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Pembayaran</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    {todayTransactions.slice(0, 5).map((transaction) => (
                                        <tr key={transaction.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                {transaction.transactionNumber}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {formatDate(transaction.createdAt)}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-600">
                                                {transaction.cashierName}
                                            </td>
                                            <td className="px-6 py-4 text-sm font-semibold text-right text-emerald-600">
                                                {formatCurrency(transaction.total)}
                                            </td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={`
                          inline-flex px-3 py-1 text-xs font-medium rounded-full
                          ${transaction.paymentMethod === 'cash' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}
                        `}>
                                                    {transaction.paymentMethod === 'cash' ? 'Tunai' : 'Kartu'}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

// Stat Card Component
interface StatCardProps {
    title: string;
    value: string;
    icon: string;
    color: string;
    warning?: boolean;
}

function StatCard({ title, value, icon, color, warning }: StatCardProps) {
    return (
        <div className={`
      bg-gradient-to-r ${color} p-6 rounded-xl text-white shadow-lg
      ${warning ? 'ring-4 ring-red-300' : ''}
    `}>
            <div className="flex items-center justify-between mb-4">
                <span className="text-4xl">{icon}</span>
                {warning && <span className="text-xs bg-white/20 px-2 py-1 rounded">Perhatian</span>}
            </div>
            <h3 className="text-sm font-medium opacity-90 mb-1">{title}</h3>
            <p className="text-3xl font-bold">{value}</p>
        </div>
    );
}

// Quick Action Button Component
interface QuickActionButtonProps {
    href: string;
    title: string;
    description: string;
    icon: string;
    color: string;
}

function QuickActionButton({ href, title, description, icon, color }: QuickActionButtonProps) {
    return (
        <Link
            href={href}
            className="block bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-200"
        >
            <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${color} text-white mb-3`}>
                <span className="text-2xl">{icon}</span>
            </div>
            <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
        </Link>
    );
}
