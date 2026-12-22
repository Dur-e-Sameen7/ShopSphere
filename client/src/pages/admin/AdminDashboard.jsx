import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/admin/stats")
      .then((response) => setStats(response.data.stats))
      .catch((err) =>
        setError(err.response?.data?.message || "Could not load statistics")
      );
  }, []);

  const cards = stats
    ? [
        ["Total Users", stats.totalUsers],
        ["Buyers", stats.totalBuyers],
        ["Sellers", stats.totalSellers],
        ["Pending Sellers", stats.pendingSellers],
        ["Products", stats.totalProducts],
        ["Active Products", stats.activeProducts],
        ["Orders", stats.totalOrders],
        ["Pending Orders", stats.pendingOrders],
        ["Delivered Orders", stats.deliveredOrders],
        ["Delivered Revenue", `$${stats.revenue.toFixed(2)}`]
      ]
    : [];

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <div className="flex flex-wrap gap-3 mt-6">
        <Link to="/admin/users" className="btn">Manage Users</Link>
        <Link to="/admin/products" className="btn">Manage Products</Link>
        <Link to="/admin/orders" className="btn">Manage Orders</Link>
      </div>

      {error && <p className="text-red-600 mt-6">{error}</p>}

      {!stats && !error ? (
        <p className="mt-8">Loading dashboard...</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-8">
          {cards.map(([label, value]) => (
            <div className="card" key={label}>
              <p className="text-sm text-slate-500">{label}</p>
              <p className="text-2xl font-bold mt-2">{value}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}