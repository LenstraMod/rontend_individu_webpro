import { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import { Plus } from "lucide-react";
import AddModal from "./components/AddModal";
import Button from "./components/button";
import { filterProducts } from "./utils/productUtils";
import { useDebounce } from "./hooks/useDebounce";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:3000";
const PAGE_SIZE = 16;

function App() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  const debouncedQuery = useDebounce(searchQuery, 300);

  useEffect(() => {
    const controller = new AbortController();

    async function getProducts() {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(`${API}/product`, {
          signal: controller.signal,
        });
        setProducts(response.data);
      } catch (err) {
        if (axios.isCancel(err)) return;
        if (err.response) {
          const status = err.response.status;
          if (status === 404) {
            setError({ status, message: "Data tidak ada" });
          } else if (status >= 500) {
            setError({
              status,
              message: "Server sedang bermasalah (" + status + ")",
            });
          } else {
            setError({ status, message: "Permintaan gagal (" + status + ")" });
          }
        } else {
          setError({
            status: null,
            message: "Tidak dapat terhubung ke server",
          });
        }
      } finally {
        setLoading(false);
      }
    }

    getProducts();
    return () => controller.abort();
  }, [retry]);

  const filteredProducts = useMemo(
    () => filterProducts(products, debouncedQuery),
    [products, debouncedQuery],
  );

  const visibleProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount],
  );

  const hasMore = visibleProducts.length < filteredProducts.length;

  const handleAdd = useCallback(async (newProduct) => {
    const res = await axios.post(`${API}/product`, newProduct);
    setProducts((prev) => [res.data, ...prev]);
    setShowModal(false);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
  }, []);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  }, []);

  const handleLoadMore = useCallback(() => {
    setVisibleCount((prev) => prev + PAGE_SIZE);
  }, []);

  return (
    <>
      <Navbar searchQuery={searchQuery} onSearchChange={handleSearchChange} />
      <main className="w-full px-10 pt-10 pb-24">
        {loading ? (
          <div className="flex flex-col justify-center items-center gap-3 py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
            <p>Memuat data.....</p>
          </div>
        ) : error ? (
          <p className="text-red-500 font-bold text-4xl md:text-6xl">
            Error {error.status ? `- ${error.status} ` : ""}- {error.message}
          </p>
        ) : visibleProducts.length > 0 ? (
          <>
            <div className="item-list grid grid-cols-2 md:grid-cols-8 gap-4">
              {visibleProducts.map((prod) => (
                <ProductCard
                  key={prod.id}
                  title={prod.productName}
                  category={prod.category}
                  price={Number(prod.productPrice)}
                  image={prod.imageUrl}
                />
              ))}
            </div>
            {hasMore && (
              <div className="flex flex-col items-center gap-2 mt-8">
                <p className="text-sm text-gray-500">
                  Menampilkan {visibleProducts.length} dari{" "}
                  {filteredProducts.length} produk
                </p>
                <Button
                  color="bg-blue-500"
                  onClick={handleLoadMore}
                  value="Muat Lebih Banyak"
                />
              </div>
            )}
          </>
        ) : (
          <p className="flex items-center justify-center text-3xl font-semibold">
            {debouncedQuery
              ? `Tidak ada produk yang cocok dengan "${debouncedQuery}"`
              : "Daftar Kosong...."}
          </p>
        )}
      </main>
      <div className="fixed bottom-10 right-10 flex gap-5">
        <Button
          color="bg-blue-500"
          onClick={() => setShowModal(true)}
          ariaLabel="Tambah produk baru"
          value={<Plus />}
        />
        <Button
          color="bg-red-500"
          onClick={() => setRetry((r) => r + 1)}
          value="Retry"
        />
      </div>
      {showModal && (
        <AddModal
          api={API}
          onClose={handleCloseModal}
          onSubmit={handleAdd}
        />
      )}
    </>
  );
}

export default App;
