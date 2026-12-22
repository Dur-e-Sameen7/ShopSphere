import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../../api/axios";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState("all");
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const response = await api.get("/admin/users", {
        params: role === "all" ? {} : { role }
      });

      setUsers(response.data.users);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Could not load users"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [role]);

  const approve = async (id) => {
    try {
      await api.patch(`/admin/sellers/${id}/approve`);
      toast.success("Seller approved");
      await loadUsers();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Approval failed"
      );
    }
  };

  const toggleBlock = async (user) => {
    try {
      await api.patch(`/admin/users/${user._id}/block`, {
        isBlocked: !user.isBlocked
      });

      toast.success(user.isBlocked ? "User unblocked" : "User blocked");
      await loadUsers();
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Update failed"
      );
    }
  };

  if (loading) return <p className="container py-10">Loading users...</p>;

  return (
    <div className="container py-10">
      <h1 className="text-3xl font-bold">Manage Users</h1>

      <select
        className="input max-w-xs mt-5"
        value={role}
        onChange={(e) => setRole(e.target.value)}
      >
        <option value="all">All Users</option>
        <option value="buyer">Buyers</option>
        <option value="seller">Sellers</option>
      </select>

      <div className="space-y-4 mt-6">
        {users.map((user) => (
          <div
            className="card flex flex-wrap justify-between items-center gap-4"
            key={user._id}
          >
            <div>
              <h2 className="font-bold">{user.name}</h2>
              <p className="text-sm text-slate-500">{user.email}</p>
              <p className="text-sm capitalize">
                {user.role}
                {user.role === "seller" &&
                  ` — ${user.isApproved ? "Approved" : "Pending"}`}
              </p>
              <p className="text-sm">
                {user.isBlocked ? "Blocked" : "Active"}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {user.role === "seller" && !user.isApproved && (
                <button
                  className="btn"
                  onClick={() => approve(user._id)}
                >
                  Approve Seller
                </button>
              )}

              {user.role !== "admin" && (
                <button
                  className="text-red-600 font-semibold"
                  onClick={() => toggleBlock(user)}
                >
                  {user.isBlocked ? "Unblock" : "Block"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}