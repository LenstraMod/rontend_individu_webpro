import {
  validateProductForm,
  filterProducts,
  formatPrice,
} from "./productUtils";

describe("validateProductForm", () => {
  test("mengembalikan valid: true untuk data produk yang lengkap dan valid (happy path)", () => {
    // Arrange
    const validForm = {
      title: "Mechanical Keyboard",
      description: "Keyboard wireless dengan switch tactile",
      category: "Elektronik",
      price: "120.5",
      image: "https://example.com/keyboard.jpg",
    };

    // Act
    const result = validateProductForm(validForm);

    // Assert
    expect(result).toEqual({ valid: true, errors: {} });
  });

  test("mengembalikan valid: true jika URL gambar dikosongkan (opsional)", () => {
    // Arrange
    const formWithoutImage = {
      title: "Mouse Wireless",
      description: "Mouse ergonomis ringan",
      price: 45,
      image: "",
    };

    // Act
    const result = validateProductForm(formWithoutImage);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  test("menolak judul/deskripsi yang hanya berisi spasi dan harga <= 0 (edge case)", () => {
    // Arrange
    const invalidForm = {
      title: "   ",
      description: "",
      price: 0,
      image: "ftp://example.com/img.png",
    };

    // Act
    const result = validateProductForm(invalidForm);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.title).toBeDefined();
    expect(result.errors.description).toBeDefined();
    expect(result.errors.price).toBeDefined();
    expect(result.errors.image).toBeDefined();
  });

  test("menangani input null atau bukan objek tanpa melempar error (invalid input)", () => {
    // Arrange
    const invalidInput = null;

    // Act
    const result = validateProductForm(invalidInput);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.form).toBe("Data form tidak valid");
  });
});

describe("filterProducts", () => {
  const sampleProducts = [
    {
      id: 1,
      productName: "Laptop Gaming Pro",
      productDescription: "RTX series 16GB RAM",
      category: "Elektronik",
    },
    {
      id: 2,
      productName: "Kemeja Flanel",
      productDescription: "Katun lembut nyaman dipakai",
      category: "Fashion",
    },
    {
      id: 3,
      productName: "Headset Wireless",
      productDescription: "Audio jernih untuk gaming",
      category: "Elektronik",
    },
  ];

  test("menyaring produk berdasarkan kata kunci secara case-insensitive (happy path)", () => {
    // Arrange
    const query = "  GAMING ";

    // Act
    const result = filterProducts(sampleProducts, query);

    // Assert
    expect(result).toHaveLength(2);
    expect(result.map((p) => p.id)).toEqual([1, 3]);
  });

  test("menyaring berdasarkan kombinasi kata kunci dan kategori tanpa memutasi array asli", () => {
    // Arrange
    const originalCopy = [...sampleProducts];

    // Act
    const result = filterProducts(sampleProducts, "katun", "fashion");

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].id).toBe(2);
    expect(sampleProducts).toEqual(originalCopy);
  });

  test("mengembalikan semua produk saat query dan kategori kosong (edge case)", () => {
    // Arrange
    const emptyQuery = "   ";

    // Act
    const result = filterProducts(sampleProducts, emptyQuery, "");

    // Assert
    expect(result).toHaveLength(3);
    expect(result).not.toBe(sampleProducts);
  });

  test("mengembalikan array kosong jika input products bukan array atau mengandung item null (invalid input)", () => {
    // Arrange
    const nonArrayInput = null;
    const listWithInvalidItems = [null, undefined, { id: 10, productName: "Tas" }];

    // Act
    const resultFromNull = filterProducts(nonArrayInput, "tas");
    const resultFromMixed = filterProducts(listWithInvalidItems, "tas");

    // Assert
    expect(resultFromNull).toEqual([]);
    expect(resultFromMixed).toHaveLength(1);
    expect(resultFromMixed[0].id).toBe(10);
  });
});

describe("formatPrice", () => {
  test("memformat angka positif dengan pemisah ribuan dan dua angka desimal (happy path)", () => {
    // Arrange
    const price = 1250.5;

    // Act
    const result = formatPrice(price);

    // Assert
    expect(result).toBe("$1,250.50");
  });

  test("menerima input string angka yang valid dan nilai nol (edge case)", () => {
    // Arrange
    const numericString = "99.9";
    const zeroPrice = 0;

    // Act
    const formattedString = formatPrice(numericString);
    const formattedZero = formatPrice(zeroPrice);

    // Assert
    expect(formattedString).toBe("$99.90");
    expect(formattedZero).toBe("$0.00");
  });

  test("mengembalikan fallback $0.00 untuk harga negatif atau input tidak valid (invalid input)", () => {
    // Arrange
    const negativePrice = -50;
    const nanInput = "bukan-angka";
    const nullInput = null;

    // Act
    const resNegative = formatPrice(negativePrice);
    const resNan = formatPrice(nanInput);
    const resNull = formatPrice(nullInput);

    // Assert
    expect(resNegative).toBe("$0.00");
    expect(resNan).toBe("$0.00");
    expect(resNull).toBe("$0.00");
  });
});
