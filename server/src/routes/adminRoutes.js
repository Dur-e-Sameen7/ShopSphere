import express from "express";

import {
  getUsers,
  approveSeller,
  blockUser,
  getAdminProducts,
  hideProduct,
  getAdminOrders,
  deliverOrder,
  cancelAdminOrder,
  getAdminStats
} from "../controllers/adminController.js";

import {
  protect,
  authorize
} from "../middleware/auth.js";

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/users", getUsers);
router.patch("/sellers/:id/approve", approveSeller);
router.patch("/users/:id/block", blockUser);

router.get("/products", getAdminProducts);
router.delete("/products/:id", hideProduct);

router.get("/orders", getAdminOrders);
router.patch("/orders/:id/deliver", deliverOrder);
router.patch("/orders/:id/cancel", cancelAdminOrder);

router.get("/stats", getAdminStats);

export default router;