# Project Akhir - Product Management System

## Deskripsi
Project ini adalah sistem manajemen produk dengan fitur login (Admin & User) dan CRUD operations untuk produk. Admin dapat menambah, mengedit, menghapus, dan menampilkan produk.

## Fitur

### Phase 1
- ✅ Flowchart dan penjelasan fungsional
- ✅ Design Frontend (HTML/CSS)
- ✅ Login page (Admin & User)
- ✅ Home page

### Phase 2
- ✅ Logika JavaScript (CRUD)
- ✅ Admin: Tambah Product
- ✅ Admin: Edit Product
- ✅ Admin: Hapus Product
- ✅ Admin: Tampilkan Product List

## Struktur Folder

```
project-akhir/
├── index.html              # Home page
├── login.html              # Login page (Admin & User)
├── admin-dashboard.html    # Admin dashboard (CRUD Product)
├── user-dashboard.html     # User dashboard (View Product)
├── css/
│   ├── style.css          # Styling umum
│   └── dashboard.css      # Styling dashboard
├── js/
│   ├── auth.js            # Logic login/logout
│   └── product.js         # Logic CRUD product
└── README.md              # Dokumentasi
```

## Cara Menggunakan

### 1. Buka Project
- Buka file `index.html` di browser

### 2. Login

**Admin:**
- Email: `admin@example.com`
- Password: `admin123`

**User:**
- Email: `user@example.com`
- Password: `user123`

### 3. Fitur Admin
- **Tambah Product**: Isi form dan klik "Add Product"
- **Edit Product**: Klik "Edit" pada produk yang ingin diubah
- **Hapus Product**: Klik "Delete" untuk menghapus produk
- **Lihat Product**: Semua produk ditampilkan di tabel

### 4. Fitur User
- **Lihat Product**: User hanya bisa melihat daftar produk tersedia

## Tech Stack
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Storage**: LocalStorage (Browser)
- **Database**: Tidak ada (data disimpan di LocalStorage)

## Notes
- Data disimpan di localStorage browser
- Jika ingin reset data, clear localStorage di DevTools
- Project ini sudah responsive untuk mobile dan desktop

## Author
- Aqilla Firdaus Aulia
