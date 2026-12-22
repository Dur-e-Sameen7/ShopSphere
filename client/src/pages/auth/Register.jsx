import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
    storeName: ""
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await register(form);

      toast.success(
        form.role === "seller"
          ? "Account created. Waiting for admin approval."
          : "Account created successfully"
      );

      navigate(
        response.user.role === "seller" ? "/seller" : "/"
      );
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-12">
      <form
        onSubmit={handleSubmit}
        className="card max-w-lg mx-auto space-y-4"
      >
        <h1 className="text-3xl font-bold text-center">
          Create Account
        </h1>

        <input
          className="input"
          placeholder="Full name"
          required
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          className="input"
          type="email"
          placeholder="Email address"
          required
          value={form.email}
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        <input
          className="input"
          type="password"
          placeholder="Password (minimum 6 characters)"
          minLength={6}
          required
          value={form.password}
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <select
          className="input"
          value={form.role}
          onChange={(e) =>
            setForm({ ...form, role: e.target.value })
          }
        >
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
        </select>

        {form.role === "seller" && (
          <input
            className="input"
            placeholder="Store name"
            required
            value={form.storeName}
            onChange={(e) =>
              setForm({
                ...form,
                storeName: e.target.value
              })
            }
          />
        )}

        <button className="btn w-full" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="text-sm text-center">
          Already registered?{" "}
          <Link
            to="/login"
            className="text-indigo-600 font-semibold"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}