import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

export default function MyProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadProducts = async () => {
    try {
      const response = await api.get("/seller/products");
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

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;

    try {
      await api.delete(`/seller/products/${id}`);
      toast.success("Product deleted");
      await loadProducts();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Delete failed"
      );
    }
  };

  if (loading) return <p className="container py-10">Loading products...</p>;

  return (
    <div className="container py-10">
      <div className="flex justify-between items-center gap-4">
        <h1 className="text-3xl font-bold">My Products</h1>
        <Link to="/seller/products/new" className="btn">Add Product</Link>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
        {products.map((product) => (
          <div className="card" key={product._id}>
            <h2 className="font-bold text-lg">{product.name}</h2>
            <p className="text-slate-500 mt-2">{product.category}</p>
            <p className="mt-2">${product.price}</p>
            <p className="text-sm mt-1">Stock: {product.stock}</p>

            <div className="flex gap-4 mt-5">
              <Link
                className="text-indigo-600 font-semibold"
                to={`/seller/products/${product._id}/edit`}
              >
                Edit
              </Link>

              <button
                className="text-red-600 font-semibold"
                onClick={() => deleteProduct(product._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <p className="mt-8 text-slate-500">You have no products yet.</p>
      )}
    </div>
  );
}