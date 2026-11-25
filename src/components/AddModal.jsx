import { useState } from "react";
import Input from "./Input";
import Button from "./button";

export default function AddModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    image: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({
        productName: form.title,
        productDescription: form.description,
        productPrice: Number(form.price),
        category: form.category || undefined,
        imageUrl: form.image || undefined,
      });
    } catch {
      setError("Gagal menambahkan produk");
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-xl bg-white p-6 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold">Tambah Produk</h2>

        <Input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Nama produk"
        />
        <Input
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Deskripsi"
        />
        <Input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Kategori"
        />
        <Input
          name="price"
          type="number"
          min="0"
          step="0.01"
          value={form.price}
          onChange={handleChange}
          placeholder="Harga"
        />
        <Input
          name="image"
          type="url"
          value={form.image}
          onChange={handleChange}
          placeholder="URL gambar"
        />

        {error && <p className="text-red-500">{error}</p>}

        <div className="flex justify-end gap-2">
          <Button color="bg-gray-500" onClick={onClose} value="Batal" />
          <Button
            color="bg-blue-500"
            type="submit"
            disabled={submitting}
            value={submitting ? "Menyimpan..." : "Simpan"}
          />
        </div>
      </form>
    </div>
  );
}
