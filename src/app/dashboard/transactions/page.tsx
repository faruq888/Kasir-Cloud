'use client';

import { useState } from 'react';
import { useTransactions } from '@/contexts/TransactionContext';
import { formatCurrency, formatDate } from '@/lib/helpers';

export default function TransactionsPage() {
    const { transactions } = useTransactions();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedTransaction, setSelectedTransaction] = useState<any>(null);

    const filteredTransactions = transactions.filter(t =>
        t.transactionNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.cashierName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Riwayat Transaksi</h1>

            <div className="bg-white rounded-xl shadow-sm p-6">
                <input
                    type="text"
                    placeholder="Cari transaksi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-6 focus:ring-2 focus:ring-purple-500"
                />

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">No. Transaksi</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Waktu</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Kasir</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Total</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Pembayaran</th>
                                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Detail</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {filteredTransactions.map((transaction) => (
                                <tr key={transaction.id} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{transaction.transactionNumber}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{formatDate(transaction.createdAt)}</td>
                                    <td className="px-6 py-4 text-sm text-gray-600">{transaction.cashierName}</td>
                                    <td className="px-6 py-4 text-sm font-semibold text-right text-emerald-600">
                                        {formatCurrency(transaction.total)}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <span className={`inline-flex px-3 py-1 text-xs font-medium rounded-full ${transaction.paymentMethod === 'cash' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                                            }`}>
                                            {transaction.paymentMethod === 'cash' ? 'Tunai' : 'Kartu'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <button
                                            onClick={() => setSelectedTransaction(transaction)}
                                            className="px-3 py-1 bg-purple-100 text-purple-600 rounded hover:bg-purple-200"
                                        >
                                            Lihat
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredTransactions.length === 0 && (
                        <div className="text-center py-8 text-gray-500">Tidak ada transaksi ditemukan</div>
                    )}
                </div>
            </div>

            {selectedTransaction && (
                <TransactionDetailModal
                    transaction={selectedTransaction}
                    onClose={() => setSelectedTransaction(null)}
                />
            )}
        </div>
    );
}

function TransactionDetailModal({ transaction, onClose }: any) {
    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-auto">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-bold">Detail Transaksi</h2>
                        <p className="text-sm text-gray-600">{transaction.transactionNumber}</p>
                    </div>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                        <div>
                            <p className="text-sm text-gray-600">Waktu</p>
                            <p className="font-medium">{formatDate(transaction.createdAt)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">Kasir</p>
                            <p className="font-medium">{transaction.cashierName}</p>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-3">Item Pembelian</h3>
                        <div className="space-y-2">
                            {transaction.items.map((item: any, idx: number) => (
                                <div key={idx} className="flex justify-between p-3 bg-gray-50 rounded-lg">
                                    <div>
                                        <p className="font-medium">{item.productName}</p>
                                        <p className="text-sm text-gray-600">{item.quantity} x {formatCurrency(item.price)}</p>
                                    </div>
                                    <p className="font-semibold text-purple-600">{formatCurrency(item.subtotal)}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="border-t pt-4 space-y-2">
                        <div className="flex justify-between"><span>Subtotal:</span><span>{formatCurrency(transaction.subtotal)}</span></div>
                        <div className="flex justify-between"><span>Pajak (10%):</span><span>{formatCurrency(transaction.tax)}</span></div>
                        <div className="flex justify-between text-lg font-bold pt-2 border-t">
                            <span>Total:</span><span className="text-purple-600">{formatCurrency(transaction.total)}</span>
                        </div>
                        <div className="flex justify-between"><span>Bayar ({transaction.paymentMethod === 'cash' ? 'Tunai' : 'Kartu'}):</span><span>{formatCurrency(transaction.amountPaid)}</span></div>
                        {transaction.paymentMethod === 'cash' && (
                            <div className="flex justify-between text-emerald-600 font-semibold">
                                <span>Kembali:</span><span>{formatCurrency(transaction.change)}</span>
                            </div>
                        )}
                    </div>
                </div>

                <button onClick={onClose} className="w-full mt-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                    Tutup
                </button>
            </div>
        </div>
    );
}
