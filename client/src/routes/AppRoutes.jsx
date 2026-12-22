
import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "../components/ProtectedRoute";

// Buyer pages
import Home from "../pages/buyer/Home";
import ProductDetails from "../pages/buyer/ProductDetails";
import Cart from "../pages/buyer/Cart";
import Checkout from "../pages/buyer/Checkout";
import MyOrders from "../pages/buyer/MyOrders";

// Authentication pages
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// Seller pages
import SellerDashboard from "../pages/seller/SellerDashboard";
import MyProducts from "../pages/seller/MyProducts";
import ProductForm from "../pages/seller/ProductForm";
import SellerOrders from "../pages/seller/SellerOrders";

// Admin pages
import AdminDashboard from "../pages/admin/AdminDashboard";
import ManageUsers from "../pages/admin/ManageUsers";
import ManageProducts from "../pages/admin/ManageProducts";
import ManageOrders from "../pages/admin/ManageOrders";

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/products/:id" element={<ProductDetails />} />

        {/* AUTHENTICATION ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* BUYER PROTECTED ROUTES */}
        <Route element={<ProtectedRoute roles={["buyer"]} />}>
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/orders" element={<MyOrders />} />
        </Route>

        {/* SELLER PROTECTED ROUTES */}
        <Route element={<ProtectedRoute roles={["seller"]} />}>
          <Route path="/seller" element={<SellerDashboard />} />
          <Route path="/seller/products" element={<MyProducts />} />
          <Route path="/seller/products/new" element={<ProductForm />} />
          <Route path="/seller/products/:id/edit" element={<ProductForm />} />
          <Route path="/seller/orders" element={<SellerOrders />} />
        </Route>

        {/* ADMIN PROTECTED ROUTES */}
        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/products" element={<ManageProducts />} />
          <Route path="/admin/orders" element={<ManageOrders />} />
        </Route>

        {/* 404 PAGE */}
        <Route
          path="*"
          element={
            <div className="container py-20 text-center">
              <h1 className="text-4xl font-bold">404</h1>
              <p className="mt-2">Page not found</p>
            </div>
          }
        />

      </Route>
    </Routes>
  );
}
