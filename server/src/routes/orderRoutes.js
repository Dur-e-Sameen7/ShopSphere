import express from "express";
import {
  createOrder,
  getMyOrders,
  cancelMyOrder
} from "../controllers/orderController.js";
import {
  protect,
  authorize
} from "../middleware/auth.js";

const router = express.Router();

router.use(protect, authorize("buyer"));

router.post("/", createOrder);
router.get("/my", getMyOrders);
router.patch("/:id/cancel", cancelMyOrder);

export default router;