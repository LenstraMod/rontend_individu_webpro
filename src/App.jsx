import { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./components/ProductCard";
import Navbar from "./components/Navbar";
import { Plus } from "lucide-react";
import AddModal from "./components/AddModal";
import Button from "./components/button";

function App() {
  const [products, setProducts] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retry, setRetry] = useState(0);

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  const API = "http://localhost:3000"

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        setError(null);

        const [response] = await Promise.all([
          axios.get(`${API}/product`),
          sleep(5000),
        ]);
        setProducts(response.data);
      } catch (error) {
        if (error.response) {
          const status = error.response.status;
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
        }
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, [retry]);

  async function handleAdd(newProduct) {
    const res = await axios.post(
      `${API}/product`,
      newProduct,
    );
    setProducts((prev) => [res.data, ...prev]);
    setShowModal(false);
  }
  return (
    <>
      <Navbar />
      <main className="w-full px-10 pt-10 ">
        {loading ? (
          <div className="flex flex-col justify-center items-center gap-3 py-20">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-blue-600" />
            <p>Memuat data.....</p>
          </div>
        ) : error ? (
          <p className="text-red-500 font-bold text-7xl">
            Error {error.status && `- ${error.status} - ${error.message}`}
          </p>
        ) : products && products.length !== 0 ? (
          <div className="item-list grid grid-cols-2 md:grid-cols-8 gap-4">
            {products.map((prod) => (
              <ProductCard
                key={prod.id}
                title={prod.productName}
                category={prod.category}
                price={Number(prod.productPrice)}
                image={prod.imageUrl}
              />
            ))}
          </div>
        ) : (
          <p className="flex items-center justify-center text-3xl font-semibold">
            Daftar Kosong....
          </p>
        )}
      </main>
      <div className="fixed bottom-10 right-10 flex gap-5">
        <Button
          color={`bg-blue-500`}
          onClick={() => setShowModal(true)}
          value={<Plus />}
        />
        <Button
          color={`bg-red-500`}
          onClick={() => setRetry((r) => r + 1)}
          value={"Retry"}
        />
      </div>
      {showModal && (
        <AddModal onClose={() => setShowModal(false)} onSubmit={handleAdd} />
      )}
    </>
  );
}

export default App;
