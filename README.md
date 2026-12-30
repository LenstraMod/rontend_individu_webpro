<div align="center">

# 📦 Katalog Produk — Tugas WebPro

Aplikasi katalog produk (frontend) bergaya e-commerce yang dibangun menggunakan **React**, **Vite**, dan **Tailwind CSS**, terhubung ke backend NestJS (`backend_indv`) melalui **Axios** untuk menampilkan, mencari, dan menambahkan produk. Dilengkapi unit testing (**Jest**) untuk fungsi logika murni serta optimisasi performa frontend.

</div>

---

## 👤 Identitas

| | |
|:--|:--|
| **Nama** | Abraham Shalom Nadeak |
| **NIM** | 1030224000080 |
| **Mata Kuliah** | Perancangan & Pemrograman Web |
| **Kelas** | BS1SE-48-REG-02 |

---

## 🛠️ Dibangun Dengan

<div align="center">

| Logo | Teknologi | Kegunaan |
|:--:|:--|:--|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="48" alt="React" /> | **React** | Library UI berbasis komponen |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" width="48" alt="Tailwind CSS" /> | **Tailwind CSS** | Styling dengan utility class |
| <img src="https://cdn.simpleicons.org/axios/5A29E4" width="48" alt="Axios" /> | **Axios** | HTTP client untuk GET dan POST ke API |
| <img src="https://cdn.simpleicons.org/jest/C21325" width="48" alt="Jest" /> | **Jest** | Unit testing untuk fungsi JavaScript murni |

</div>

---

## ✨ Fitur

| Fitur | Keterangan |
|:--|:--|
| Daftar produk & Load More | Mengambil data produk dari API dan menampilkannya per 16 item (*pagination*) |
| Pencarian *debounced* | Menyaring produk secara *real-time* dengan debounce 300ms |
| Tambah produk + validasi | Form modal dengan validasi input berbasis fungsi murni sebelum POST |
| Loading, error & retry state | Indikator memuat, penanganan error per status HTTP, dan tombol Retry |

---

## 🧪 Unit Testing (Jest — Arrange-Act-Assert)

Tiga fungsi JavaScript murni dipisahkan ke [`src/utils/productUtils.js`](src/utils/productUtils.js) dan diuji di [`src/utils/productUtils.test.js`](src/utils/productUtils.test.js) dengan total **11 test case** (mencakup *happy path*, *edge case*, dan *invalid input*):

| Fungsi | Kontrak (Seharusnya vs Tidak Seharusnya) |
|:--|:--|
| `validateProductForm(form)` | **Seharusnya:** mengembalikan `{ valid: true, errors: {} }` jika judul, deskripsi, harga (`> 0`), dan URL gambar opsional (`http`/`https`) valid. **Tidak seharusnya:** menerima teks spasi saja, harga `<= 0`/non-angka, protokol URL selain `http`/`https`, atau melempar error saat input `null`. |
| `filterProducts(products, query, category)` | **Seharusnya:** mengembalikan array baru berisi produk yang cocok secara *case-insensitive* pada nama, deskripsi, atau kategori tanpa mengubah array asli. **Tidak seharusnya:** memutasi array input atau crash jika input bukan array / ada item `null`. |
| `formatPrice(price, locale, currency)` | **Seharusnya:** memformat angka `>= 0` atau string numerik menjadi format mata uang dengan pemisah ribuan dan 2 desimal (`$1,250.50`). **Tidak seharusnya:** menampilkan `NaN`, `Infinity`, atau angka negatif (mengembalikan fallback `"$0.00"`). |

### Screenshot Hasil Run Jest (`pnpm test`)

![Hasil Unit Test Jest](docs/screenshots/unit-test-jest.png)

---

## ⚡ Audit Performa (Lighthouse) & Optimisasi

### Temuan Awal (Sebelum Optimisasi)
1. **Artificial delay `sleep(5000)`** saat fetch produk membuat halaman tertahan pada spinner *"Memuat data..."* selama 5 detik (terlihat di filmstrip Lighthouse sebelum optimisasi).
2. **Logo eksternal 1280px dari Wikimedia** memicu *third-party cookies* dan peringatan di DevTools Issues (*Best Practices: 77*).
3. **Gambar kartu produk** belum memakai `loading="lazy"`, `decoding="async"`, dan dimensi eksplisit, serta seluruh daftar produk dirender sekaligus tanpa pagination atau memoization.
4. **Aksesibilitas & SEO:** tombol ikon `+` belum memiliki `aria-label` (*Accessibility: 90*) dan `index.html` belum memiliki `<meta name="description">` (*SEO: 83*).

### Optimisasi yang Diterapkan
- **Optimisasi Gambar:** menambahkan `loading="lazy"`, `decoding="async"`, `width`/`height` pada [`ProductCard.jsx`](src/components/ProductCard.jsx), serta mengganti logo eksternal 1280px menjadi SVG lokal 3,6 KB (`public/tokopedia-logo.svg`) dengan `fetchPriority="high"`.
- **Menghindari Render Ulang Berlebihan:** menerapkan `React.memo` pada `ProductCard` dan `Navbar`, serta `useMemo` dan `useCallback` di [`App.jsx`](src/App.jsx).
- **Debouncing Pencarian:** menambahkan hook [`useDebounce.js`](src/hooks/useDebounce.js) (`300ms`) agar filter tidak berjalan di setiap ketikan.
- **Pagination ("Muat Lebih Banyak"):** membatasi render awal menjadi 16 produk per halaman (`PAGE_SIZE = 16`) dan menghapus delay buatan `sleep(5000)`.
- **Aksesibilitas & SEO:** menambahkan `aria-label` pada tombol tambah produk dan `<meta name="description">` di `index.html`.

### Perbandingan Skor Lighthouse (Sebelum vs Sesudah)

| Kategori | Sebelum | Sesudah | Perubahan |
|:--|--:|--:|:--|
| **Performance** | 100 *(masih spinner)* | **100** *(produk langsung tampil)* | Produk tampil langsung tanpa delay 5 detik |
| **Accessibility** | 90 | **95** | +5 (`aria-label` pada tombol aksi) |
| **Best Practices** | 77 | **100** | +23 (hilangnya *third-party cookies* & error eksternal) |
| **SEO** | 83 | **92** | +9 (`<meta name="description">`) |

**Kenapa perubahan ini berdampak:**
- Menghapus `sleep(5000)` dan menggunakan pagination 16 item membuat konten utama (katalog produk) langsung dirender begitu data tiba tanpa membebani DOM dengan puluhan/ratusan kartu sekaligus.
- `loading="lazy"` + dimensi eksplisit mencegah browser mengunduh gambar di luar viewport secara bersamaan dan menjaga `CLS = 0`.
- Mengganti logo eksternal 1280px dengan SVG lokal 3,6 KB menghilangkan latensi jaringan pihak ketiga serta peringatan *third-party cookies*, sehingga skor *Best Practices* naik dari **77** ke **100**.
- `useDebounce`, `React.memo`, `useMemo`, dan `useCallback` menjaga interaksi pencarian dan modal tetap responsif tanpa memicu render ulang yang tidak perlu pada seluruh daftar produk.

| Sebelum Optimisasi | Sesudah Optimisasi |
|:--:|:--:|
| ![Lighthouse Sebelum Optimisasi](docs/screenshots/lighthouse-before.png) | ![Lighthouse Sesudah Optimisasi](docs/screenshots/lighthouse-after.png) |

---

## 🖼️ Tampilan Aplikasi (Desktop & Mobile)

### Tampilan Desktop (1440×900)
![Tampilan Desktop](docs/screenshots/desktop-view.png)

### Tampilan Mobile (390×844)
<p align="center">
  <img src="docs/screenshots/mobile-view.png" alt="Tampilan Mobile" width="320" />
</p>

---

## 🚀 Menjalankan Proyek

```bash
# Install dependencies
pnpm install

# Menjalankan development server
pnpm dev

# Menjalankan unit test (Jest)
pnpm test

# Build produksi
pnpm build
```
