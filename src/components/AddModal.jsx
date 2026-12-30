import { useState } from "react";
import Input from "./Input";
import Button from "./button";
import AiAssist from "./AiAssist";
import { validateProductForm } from "../utils/productUtils";

export default function AddModal({ api, onClose, onSubmit }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    image: "",
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  // Hasil AI hanya mengisi form; pengguna tetap memeriksa lalu menekan Simpan.
  const applyDraft = (draft) => {
    setForm((prev) => ({
      ...prev,
      title: draft.productName,
      description: draft.productDescription,
      category: draft.category,
      price: String(draft.productPrice),
    }));
    setFieldErrors({});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validation = validateProductForm(form);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    setError(null);
    setFieldErrors({});
    try {
      await onSubmit({
        productName: form.title.trim(),
        productDescription: form.description.trim(),
        productPrice: Number(form.price),
        category: form.category.trim() || undefined,
        imageUrl: form.image.trim() || undefined,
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
        noValidate
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[90vh] overflow-y-auto rounded-xl bg-white p-6 flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold">Tambah Produk</h2>

        <AiAssist api={api} onDraft={applyDraft} />

        <div>
          <Input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nama produk"
          />
          {fieldErrors.title && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.title}</p>
          )}
        </div>

        <div>
          <Input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Deskripsi"
          />
          {fieldErrors.description && (
            <p className="text-red-500 text-sm mt-1">
              {fieldErrors.description}
            </p>
          )}
        </div>

        <Input
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Kategori (opsional)"
        />

        <div>
          <Input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="Harga"
          />
          {fieldErrors.price && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.price}</p>
          )}
        </div>

        <div>
          <Input
            name="image"
            type="url"
            value={form.image}
            onChange={handleChange}
            placeholder="URL gambar (opsional)"
          />
          {fieldErrors.image && (
            <p className="text-red-500 text-sm mt-1">{fieldErrors.image}</p>
          )}
        </div>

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
