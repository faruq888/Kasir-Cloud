# Panduan Setup Google OAuth 2.0 (Frontend-Only)

Panduan lengkap untuk mengkonfigurasi Google OAuth 2.0 Client ID untuk aplikasi POS frontend-only.

## 📋 Prerequisites

- Akun Google (Gmail)
- Akses ke [Google Cloud Console](https://console.cloud.google.com/)

## 🔧 Step-by-Step Setup

### Step 1: Buka Google Cloud Console

1. Kunjungi [Google Cloud Console](https://console.cloud.google.com/)
2. Login dengan akun Google Anda

### Step 2: Buat Project Baru (atau Pilih yang Sudah Ada)

1. Klik dropdown project di bagian atas
2. Klik tombol **"New Project"**
3. Masukkan nama project (contoh: "POS Cashier App")
4. Klik **"Create"**
5. Tunggu hingga project selesai dibuat (±30 detik)

### Step 3: Aktifkan Google+ API (Opsional)

> **Note:** Untuk project baru, langkah ini mungkin tidak diperlukan. Google OAuth2.0 sudah aktif secara default.

1. Buka **"APIs & Services"** > **"Library"**
2. Cari **"Google+ API"**
3. Klik **"Enable"**

### Step 4: Konfigurasi OAuth Consent Screen

1. Pergi ke **"APIs & Services"** > **"OAuth consent screen"**
2. Pilih **"External"** (karena ini aplikasi publik)
3. Klik **"Create"**

**Isi informasi berikut:**

- **App name:** POS Cashier (atau nama yang Anda inginkan)
- **User support email:** Email Anda
- **Developer contact information:** Email Anda
- **Logo:** (opsional)

4. Klik **"Save and Continue"**
5. Di halaman **"Scopes"**, klik **"Save and Continue"** (tidak perlu menambahkan scope)
6. Di halaman **"Test users"** (opsional), tambahkan email Anda sebagai test user
7. Klik **"Save and Continue"**
8. Review summary dan klik **"Back to Dashboard"**

### Step 5: Buat OAuth 2.0 Client ID

1. Pergi ke **"APIs & Services"** > **"Credentials"**
2. Klik **"+ Create Credentials"**
3. Pilih **"OAuth client ID"**

**Konfigurasi Client ID:**

- **Application type:** Web application
- **Name:** POS Frontend Client (atau nama yang Anda suka)

**Authorized JavaScript origins:**

Tambahkan URL berikut (klik **"+ Add URI"**):

```
http://localhost:3000
```

Jika sudah deploy ke production, tambahkan juga:

```
https://your-domain.vercel.app
```

**Authorized redirect URIs:**

> ⚠️ **PENTING:** Untuk aplikasi frontend-only (client-side OAuth), **JANGAN** menambahkan redirect URIs. Kosongkan bagian ini.

4. Klik **"Create"**

### Step 6: Copy Client ID

1. Setelah dibuat, akan muncul popup dengan **Client ID** dan **Client Secret**
2. **Copy Client ID** (yang panjang, diakhiri dengan `.apps.googleusercontent.com`)
3. **Client Secret TIDAK diperlukan** untuk frontend-only app
4. Klik **"OK"**

**Example Client ID:**
```
123456789012-abc123xyz456.apps.googleusercontent.com
```

### Step 7: Simpan ke Environment Variable

1. Buka project Next.js Anda
2. Buat file `.env.local` di root folder (jika belum ada)
3. Tambahkan:

```env
NEXT_PUBLIC_GOOGLE_CLIENT_ID=paste-client-id-anda-disini.apps.googleusercontent.com
```

4. **Restart** development server Anda:

```bash
npm run dev
```

## ✅ Test Login

1. Buka aplikasi di `http://localhost:3000`
2. Klik tombol **"Sign in with Google"**
3. Pilih akun Google Anda
4. Izinkan akses ke aplikasi
5. Anda akan diarahkan ke halaman role selection

Jika berhasil, Anda akan melihat:
- ✅ Nama dan foto profil Google Anda
- ✅ Email Anda
- ✅ Pilihan role (Admin/Cashier)

## 🐛 Troubleshooting

### Error: "redirect_uri_mismatch"

**Solusi:**
- Pastikan `http://localhost:3000` ada di **Authorized JavaScript origins**
- **JANGAN** tambahkan redirect URIs (kosongkan)
- Restart development server

### Error: "Invalid Client ID"

**Solusi:**
- Cek kembali Client ID di file `.env.local`
- Pastikan tidak ada spasi atau typo
- Pastikan format: `xxx.apps.googleusercontent.com`
- Restart server setelah mengubah `.env.local`

### Google Login Tidak Muncul

**Solusi:**
- Cek console browser (F12) untuk error
- Pastikan paket `@react-oauth/google` sudah terinstall
- Pastikan environment variable `NEXT_PUBLIC_GOOGLE_CLIENT_ID` terbaca

### Error: "Access Blocked: This app's request is invalid"

**Solusi:**
- Lengkapi OAuth Consent Screen
- Tambahkan email Anda sebagai test user
- Tunggu beberapa menit untuk propagasi

## 📱 Production Deployment

Saat deploy ke production (misalnya Vercel):

1. **Tambahkan URL production** ke Authorized JavaScript origins:
   ```
   https://your-app.vercel.app
   ```

2. **Update environment variable** di platform hosting (Vercel/Netlify):
   - Variable name: `NEXT_PUBLIC_GOOGLE_CLIENT_ID`
   - Value: Client ID Anda

3. **Redeploy** aplikasi untuk menerapkan perubahan

## 🔒 Keamanan

- **Jangan** commit file `.env.local` ke Git
- Client ID **boleh** terekspos di frontend (tidak masalah)
- Client Secret **TIDAK diperlukan** untuk frontend-only app
- Untuk production real, gunakan backend untuk verifikasi token

## 📚 Referensi

- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [@react-oauth/google Documentation](https://www.npmjs.com/package/@react-oauth/google)
- [Next.js Environment Variables](https://nextjs.org/docs/app/building-your-application/configuring/environment-variables)

---

**Selamat!** Google OAuth sudah siap digunakan! 🎉
