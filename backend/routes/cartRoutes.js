import express from "express";
import {
  addToCart,
  getCartByUser,
  updateCartItem,
  removeCartItem,
  clearCart
} from "../controllers/cartController.js";
import { protect } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// Routes
router.post("/add", protect, addToCart);                 
router.get("/", protect, getCartByUser);          
router.put("/update", protect, updateCartItem);          
router.delete("/remove", protect, removeCartItem);       
router.delete("/clear", protect, clearCart);     

export default router;