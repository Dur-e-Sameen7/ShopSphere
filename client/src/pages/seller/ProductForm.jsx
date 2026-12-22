import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import api from "../../api/axios";

const initialForm = {
  name: "",
  description: "",
  price: "",
  category: "Kitchen",
  imageUrl: "",
  stock: ""
};

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!id) return;

    api.get("/seller/products")
      .then((response) => {
        const product = response.data.products.find(
          (item) => item._id === id
        );

        if (product) {
          setForm({
            name: product.name,
            description: product.description,
            price: product.price,
            category: product.category,
            imageUrl: product.imageUrl,
            stock: product.stock
          });
        }
      })
      .catch(() => toast.error("Could not load product"));
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const data = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      };

      if (id) {
        await api.put(`/seller/products/${id}`, data);
        toast.success("Product updated");
      } else {
        await api.post("/seller/products", data);
        toast.success("Product created");
      }

      navigate("/seller/products");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not save product"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-10">
      <form onSubmit={handleSubmit} className="card max-w-2xl mx-auto space-y-4">
        <h1 className="text-2xl font-bold">
          {id ? "Edit Product" : "Add Product"}
        </h1>

        <input
          className="input"
          placeholder="Product name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <textarea
          className="input min-h-28"
          placeholder="Description"
          value={form.description}
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <input
          className="input"
          type="number"
          min="1"
          step="0.01"
          placeholder="Price"
          required
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <select
          className="input"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        >
          {["Kitchen", "Decor", "Bedding", "Lighting", "Storage"].map(
            (category) => (
              <option key={category}>{category}</option>
            )
          )}
        </select>

        <input
          className="input"
          type="url"
          placeholder="Product image URL (optional)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
        />

        <input
          className="input"
          type="number"
          min="0"
          step="1"
          placeholder="Stock"
          required
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: e.target.value })}
        />

        <button className="btn w-full" disabled={loading}>
          {loading ? "Saving..." : "Save Product"}
        </button>
      </form>
    </div>
  );
}