import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const response = await api.get("/admin/products");
      setProducts(response.data.products);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not load products"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const hideProduct = async (id) => {
    if (!window.confirm("Hide this product from the store?")) return;

    try {
      await api.delete(`/admin/products/${id}`);
      toast.success("Product hidden");
      await loadProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not hide product"
      );
    }
  };

  if (loading) return <p className="container py-10">Loading products...</p>;

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold mb-6">Manage Products</h1>

      <div className="space-y-4">
        {products.map((product) => (
          <div
            className="card flex flex-wrap justify-between items-center gap-4"
            key={product._id}
          >
            <div>
              <h2 className="font-bold">{product.name}</h2>
              <p className="text-sm text-slate-500">
                Seller: {product.seller?.storeName || product.seller?.name}
              </p>
              <p>${product.price} · {product.category}</p>
              <p className="text-sm">
                {product.isActive ? "Visible" : "Hidden"}
              </p>
            </div>

            {product.isActive && (
              <button
                className="text-red-600 font-semibold"
                onClick={() => hideProduct(product._id)}
              >
                Hide Product
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}