
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../../api/axios";
import { useCart } from "../../context/CartContext";
import { formatCurrency } from "../../utils/formatCurrency";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get(`/products/${id}`)
      .then((response) => setProduct(response.data.product))
      .catch((err) =>
        setError(err.response?.data?.message || "Product not found")
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <p className="container py-10">Loading product...</p>;
  }

  if (error) {
    return <p className="container py-10 text-red-600">{error}</p>;
  }

  if (!product) return null;

  return (
    <div className="container py-10">
      <Link to="/" className="text-indigo-600">
        ← Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-10 mt-6">
        <div className="rounded-xl bg-slate-100 min-h-80 overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="grid place-items-center min-h-80 text-slate-400">
              No image available
            </div>
          )}
        </div>

        <div>
          <p className="text-indigo-600">{product.category}</p>

          <h1 className="text-3xl font-bold mt-2">
            {product.name}
          </h1>

          <p className="text-2xl font-bold mt-5">
            {formatCurrency(product.price)}
          </p>

          <p className="text-slate-600 mt-5">
            {product.description}
          </p>

          <p className="mt-4">
            Available stock: {product.stock}
          </p>

          <p className="text-sm text-slate-500 mt-2">
            Store: {product.seller?.storeName || product.seller?.name}
          </p>

          <button
            className="btn mt-8"
            disabled={product.stock < 1}
            onClick={() => addToCart(product)}
          >
            {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
