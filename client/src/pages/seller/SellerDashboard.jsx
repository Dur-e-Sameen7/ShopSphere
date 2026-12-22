import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SellerDashboard() {
  const { user } = useAuth();

  if (!user?.isApproved) {
    return (
      <div className="container py-16">
        <div className="card max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold">Seller Approval Pending</h1>
          <p className="text-slate-600 mt-3">
            Your store is waiting for administrator approval.
            You can manage your products after approval.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold">
        Seller Dashboard
      </h1>

      <p className="text-slate-600 mt-2">
        Welcome, {user.storeName || user.name}.
      </p>

      <div className="grid sm:grid-cols-2 gap-5 mt-8">
        <Link to="/seller/products" className="card hover:border-indigo-400">
          <h2 className="text-xl font-bold">My Products</h2>
          <p className="text-slate-500 mt-2">Add and manage your products.</p>
        </Link>

        <Link to="/seller/orders" className="card hover:border-indigo-400">
          <h2 className="text-xl font-bold">My Orders</h2>
          <p className="text-slate-500 mt-2">View and manage customer orders.</p>
        </Link>
      </div>
    </div>
  );
}