import express from "express";
import {
  createOrder,
  getOrders,
  getOrdersByUser,
  updateOrderStatus,
  deleteOrder,
  deleteOrderProduct
} from "../controllers/orderController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Routes
router.post("/", protect, createOrder);                         // Create order
router.get("/", protect, admin, getOrders);                     // Get all orders (admin)
router.get("/:userId", protect, getOrdersByUser);              // Get orders by user
router.put("/:id", protect, admin, updateOrderStatus);        // Update order status
router.delete("/:id", protect, deleteOrder);                  // Delete order
router.delete("/:orderId/products/:productId", protect, deleteOrderProduct);

export default router;