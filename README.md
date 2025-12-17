# Frontend-Only POS Cashier Application

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-15-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![License](https://img.shields.io/badge/license-MIT-green)

Aplikasi Point of Sale (POS) modern yang dibangun dengan Next.js 14, menggunakan Google OAuth untuk autentikasi, dan LocalStorage untuk penyimpanan data. **Ini adalah aplikasi frontend-only** yang cocok untuk pembelajaran dan prototype.

## ✨ Fitur Utama

- 🔐 **Google OAuth Authentication** - Login menggunakan akun Google
- 👤 **Role-Based Access** - Admin dan Kasir dengan hak akses berbeda
- 🛒 **POS System** - Interface kasir yang intuitif dengan cart dan checkout
- 📦 **Product Management** - CRUD produk lengkap (Admin only)
- 💰 **Transaction Processing** - Proses transaksi dengan perhitungan pajak otomatis
- 🧾 **Receipt Generation** - Cetak struk pembelian
- 📊 **Sales Dashboard** - Ringkasan penjualan dan statistik harian
- 💾 **LocalStorage Persistence** - Data tersimpan di browser

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ dan npm
- Google Cloud Platform account (untuk OAuth Client ID)

### Installation

```bash
# Clone atau download project
cd pos-frontend

# Install dependencies
npm install

# Setup environment variables
# Buat file .env.local dan tambahkan:
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your-google-client-id.apps.googleusercontent.com

# Run development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 🔧 Google OAuth Setup

1. **Buka [Google Cloud Console](https://console.cloud.google.com/)**
2. **Buat project baru** atau pilih project yang sudah ada
3. **Aktifkan Google+ API** (optional untuk project baru)
4. **Buat OAuth 2.0 Client ID:**
   - Pergi ke "APIs & Services" > "Credentials"
   - Klik "Create Credentials" > "OAuth client ID"
   - Pilih "Web application"
   - Tambahkan **Authorized JavaScript origins**:
     - `http://localhost:3000` (development)
     - URL production Anda (jika deploy)
   - **Jangan** perlu menambahkan redirect URIs (frontend-only)
5. **Copy Client ID** dan paste ke file `.env.local`

## 📁 Project Structure

```
pos-frontend/
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── page.tsx             # Login page
│   │   ├── role-selection/      # Role selection page
│   │   └── dashboard/           # Protected dashboard
│   │       ├── page.tsx         # Dashboard home
│   │       ├── pos/             # POS/Cashier
│   │       ├── products/        # Product management
│   │       └── transactions/    # Transaction history
│   ├── components/              # React components
│   │   └── auth/
│   │       └── ProtectedRoute.tsx
│   ├── contexts/                # React Context (State Management)
│   │   ├── AuthContext.tsx
│   │   ├── ProductsContext.tsx
│   │   ├── CartContext.tsx
│   │   └── TransactionContext.tsx
│   ├── lib/                     # Utilities
│   │   ├── storage.ts          # LocalStorage helpers
│   │   ├── helpers.ts          # Format & calculation
│   │   └── sampleData.ts       # Initial products
│   └── types/
│       └── types.ts            # TypeScript interfaces
├── .env.local                   # Environment variables
└── package.json
```

## 💻 Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Authentication:** @react-oauth/google
- **State Management:** React Context API
- **Storage:** Browser LocalStorage
- **Deployment:** Vercel (recommended)

## 🎯 Key Pages

### 1. Login (`/`)
Halaman login dengan tombol "Sign in with Google"

### 2. Role Selection (`/role-selection`)
Pilih role: Admin atau Kasir setelah login

### 3. Dashboard (`/dashboard`)
- Overview penjualan hari ini
- Statistik produk dan transaksi
- Quick actions

### 4. POS / Kasir (`/dashboard/pos`)
- Grid produk dengan search & filter
- Shopping cart
- Checkout dengan metode pembayaran
- Receipt generation

### 5. Products (`/dashboard/products`) - Admin Only
- Tabel produk
- Add/Edit/Delete produk
- Search dan filter

### 6. Transactions (`/dashboard/transactions`)
- Riwayat semua transaksi
- Detail transaksi
- Filter dan search

## 📊 LocalStorage Data Structure

Data disimpan dengan key berikut:

```typescript
// User authentication
pos_user: {
  token: string,
  name: string,
  email: string,
  picture: string,
  role: 'admin' | 'cashier',
  loginTime: string
}

// Products array
pos_products: Product[]

// Transactions array
pos_transactions: Transaction[]
```

## ⚠️ Security Limitations

**PENTING:** Aplikasi ini adalah frontend-only demo dan memiliki keterbatasan keamanan:

- ❌ Token disimpan di LocalStorage (dapat diakses via DevTools)
- ❌ Tidak ada server-side validation
- ❌ Data dapat dimodifikasi via browser
- ❌ Tidak ada enkripsi data
- ❌ Tidak cocok untuk production dengan data sensitif

**Gunakan hanya untuk:**
- ✅ Pembelajaran Next.js & React
- ✅ Prototype dan demo
- ✅ Internal tools untuk testing

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Jangan lupa tambahkan environment variable `NEXT_PUBLIC_GOOGLE_CLIENT_ID` di Vercel dashboard dan update authorized JavaScript origins di Google Cloud Console dengan URL production Anda.

## 📝 Sample Data

Aplikasi sudah include 12 sample products di berbagai kategori (Minuman, Makanan, Snack). Data ini akan otomatis dimuat pada pertama kali aplikasi dibuka.

## 🛠️ Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📄 License

MIT License - bebas digunakan untuk pembelajaran dan development

## 🤝 Contributing

Ini adalah project pembelajaran. Feel free to fork dan customize sesuai kebutuhan Anda!

## 📧 Support

Jika ada pertanyaan atau issue, silakan buka issue di GitHub repository.

---

**Happy Coding! 🎉**

Dibuat dengan ❤️ menggunakan Next.js dan React
