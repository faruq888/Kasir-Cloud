'use client';

/**
 * Role Selection Page
 * 
 * After Google login, user selects their role (Admin or Cashier).
 * Role is stored with user data in LocalStorage.
 */

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import Image from 'next/image';

export default function RoleSelectionPage() {
    const { user, setUserRole } = useAuth();
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<'admin' | 'cashier' | null>(null);

    useEffect(() => {
        // Redirect to login if not authenticated
        if (!user) {
            router.push('/');
            return;
        }

        // If role already set, redirect to dashboard
        if (user.role && user.role !== 'cashier') {
            router.push('/dashboard');
        }
    }, [user, router]);

    const handleRoleSelect = (role: 'admin' | 'cashier') => {
        setSelectedRole(role);
        setUserRole(role);
        router.push('/dashboard');
    };

    if (!user) {
        return null;
    }

    return (
        <div className="min-h-screen flex items-center justify-center gradient-primary p-4">
            <div className="max-w-4xl w-full">
                {/* Header */}
                <div className="text-center text-white mb-10 animate-slide-up">
                    <div className="flex justify-center mb-6">
                        {user.picture && (
                            <Image
                                src={user.picture}
                                alt={user.name}
                                width={80}
                                height={80}
                                className="rounded-full border-4 border-white shadow-lg"
                            />
                        )}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                        Selamat Datang, {user.name}!
                    </h1>
                    <p className="text-lg md:text-xl opacity-90">
                        Pilih peran Anda untuk melanjutkan
                    </p>
                </div>

                {/* Role Cards */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Admin Role */}
                    <RoleCard
                        title="Admin"
                        description="Akses penuh ke semua fitur sistem"
                        icon={
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                        }
                        features={[
                            'Manajemen produk',
                            'Lihat semua transaksi',
                            'Laporan penjualan',
                            'Kelola sistem POS',
                        ]}
                        color="from-indigo-500 to-purple-600"
                        onSelect={() => handleRoleSelect('admin')}
                        selected={selectedRole === 'admin'}
                    />

                    {/* Cashier Role */}
                    <RoleCard
                        title="Kasir"
                        description="Akses untuk melayani transaksi pelanggan"
                        icon={
                            <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                            </svg>
                        }
                        features={[
                            'Proses transaksi',
                            'Cari produk',
                            'Cetak struk',
                            'Riwayat transaksi',
                        ]}
                        color="from-cyan-500 to-blue-600"
                        onSelect={() => handleRoleSelect('cashier')}
                        selected={selectedRole === 'cashier'}
                    />
                </div>

                {/* Note */}
                <div className="mt-8 text-center">
                    <p className="text-white text-sm opacity-75">
                        💡 Anda dapat mengubah peran ini kapan saja dengan logout dan login kembali
                    </p>
                </div>
            </div>
        </div>
    );
}

// Role Card Component
interface RoleCardProps {
    title: string;
    description: string;
    icon: React.ReactNode;
    features: string[];
    color: string;
    onSelect: () => void;
    selected: boolean;
}

function RoleCard({ title, description, icon, features, color, onSelect, selected }: RoleCardProps) {
    return (
        <div
            onClick={onSelect}
            className={`
        bg-white rounded-2xl p-8 cursor-pointer transform transition-all duration-300
        hover:scale-105 hover:shadow-2xl
        ${selected ? 'ring-4 ring-white shadow-2xl scale-105' : 'shadow-xl'}
      `}
        >
            <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${color} text-white mb-4`}>
                {icon}
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
            <p className="text-gray-600 mb-6">{description}</p>

            <ul className="space-y-2 mb-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center text-gray-700">
                        <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {feature}
                    </li>
                ))}
            </ul>

            <button
                className={`
          w-full py-3 rounded-xl font-semibold transition-all
          ${selected
                        ? `bg-gradient-to-r ${color} text-white`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }
        `}
            >
                {selected ? '✓ Dipilih' : 'Pilih Peran'}
            </button>
        </div>
    );
}
