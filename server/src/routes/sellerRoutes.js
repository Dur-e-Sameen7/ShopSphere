import express from "express";
import {
  getSellerProducts,
  createSellerProduct,
  updateSellerProduct,
  deleteSellerProduct,
  getSellerOrders,
  shipSellerOrder,
  cancelSellerOrder
} from "../controllers/sellerController.js";

import {
  protect,
  authorize,
  approvedSeller
} from "../middleware/auth.js";

const router = express.Router();

router.use(protect, authorize("seller"));

router.get("/products", getSellerProducts);

router.post(
  "/products",
  approvedSeller,
  createSellerProduct
);

router.put(
  "/products/:id",
  approvedSeller,
  updateSellerProduct
);

router.delete(
  "/products/:id",
  approvedSeller,
  deleteSellerProduct
);

router.get(
  "/orders",
  approvedSeller,
  getSellerOrders
);

router.patch(
  "/orders/:id/ship",
  approvedSeller,
  shipSellerOrder
);

router.patch(
  "/orders/:id/cancel",
  approvedSeller,
  cancelSellerOrder
);

export default router;