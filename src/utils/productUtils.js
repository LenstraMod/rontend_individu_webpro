/**
 * Validasi data form tambah produk sebelum dikirim ke API.
 *
 * Kontrak:
 * - Seharusnya: mengembalikan `{ valid: true, errors: {} }` jika nama produk,
 *   deskripsi, dan harga (> 0) terisi valid, serta URL gambar kosong atau
 *   berformat http/https yang valid.
 * - Tidak seharusnya: menerima nama/deskripsi kosong atau hanya spasi, harga
 *   <= 0 / bukan angka, URL gambar selain http/https, atau melempar error jika
 *   input null/undefined.
 */
export function validateProductForm(form) {
  if (!form || typeof form !== "object") {
    return {
      valid: false,
      errors: { form: "Data form tidak valid" },
    };
  }

  const errors = {};

  const title = typeof form.title === "string" ? form.title.trim() : "";
  if (!title) {
    errors.title = "Nama produk wajib diisi";
  }

  const description =
    typeof form.description === "string" ? form.description.trim() : "";
  if (!description) {
    errors.description = "Deskripsi produk wajib diisi";
  }

  const rawPrice = form.price;
  const isEmptyPrice =
    rawPrice === "" ||
    rawPrice === null ||
    rawPrice === undefined ||
    typeof rawPrice === "boolean";
  const numericPrice = isEmptyPrice ? NaN : Number(rawPrice);

  if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    errors.price = "Harga harus berupa angka lebih dari 0";
  }

  const image = typeof form.image === "string" ? form.image.trim() : "";
  if (image) {
    try {
      const parsedUrl = new URL(image);
      if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
        errors.image = "URL gambar harus diawali http:// atau https://";
      }
    } catch {
      errors.image = "URL gambar tidak valid";
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Menyaring daftar produk berdasarkan kata kunci pencarian dan kategori opsional.
 *
 * Kontrak:
 * - Seharusnya: mengembalikan array baru berisi produk yang cocok secara
 *   case-insensitive pada productName, productDescription, atau category
 *   (dan sesuai kategori jika diberikan), tanpa mengubah array asli.
 * - Tidak seharusnya: memutasi array input, crash saat products bukan array
 *   atau terdapat field kosong/null, atau menyertakan produk yang tidak cocok.
 */
export function filterProducts(products, query = "", category = "") {
  if (!Array.isArray(products)) {
    return [];
  }

  const normalizedQuery =
    typeof query === "string" ? query.trim().toLowerCase() : "";
  const normalizedCategory =
    typeof category === "string" ? category.trim().toLowerCase() : "";

  return products.filter((item) => {
    if (!item || typeof item !== "object") {
      return false;
    }

    const itemCategory =
      typeof item.category === "string" ? item.category.trim().toLowerCase() : "";

    if (normalizedCategory && itemCategory !== normalizedCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const name =
      typeof item.productName === "string" ? item.productName.toLowerCase() : "";
    const desc =
      typeof item.productDescription === "string"
        ? item.productDescription.toLowerCase()
        : "";

    return (
      name.includes(normalizedQuery) ||
      desc.includes(normalizedQuery) ||
      itemCategory.includes(normalizedQuery)
    );
  });
}

/**
 * Memformat nilai harga numerik menjadi string mata uang yang konsisten.
 *
 * Kontrak:
 * - Seharusnya: memformat angka >= 0 atau string angka valid menjadi format
 *   mata uang dengan pemisah ribuan dan 2 desimal (contoh: 1250 -> "$1,250.00").
 * - Tidak seharusnya: menghasilkan "NaN", "Infinity", atau harga negatif;
 *   untuk input tidak valid/negatif harus mengembalikan fallback "$0.00".
 */
export function formatPrice(price, locale = "en-US", currency = "USD") {
  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const isInvalidRaw =
    price === "" ||
    price === null ||
    price === undefined ||
    typeof price === "boolean";
  const numericPrice = isInvalidRaw ? NaN : Number(price);

  if (!Number.isFinite(numericPrice) || numericPrice < 0) {
    return formatter.format(0);
  }

  return formatter.format(numericPrice);
}
