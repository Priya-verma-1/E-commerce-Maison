import express from "express";
import { createProduct, getProducts, getProductById, updateProduct, deleteProduct }
from "../controllers/productController.js";
import { protect, admin } from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Routes
router.post("/", protect, admin, upload.single("image"), createProduct);        
router.get("/", protect, getProducts);           
router.get("/:id", protect, getProductById);     
router.put("/:id", protect, admin, upload.single("image"), updateProduct);      
router.delete("/:id", protect, admin, deleteProduct);   

export default router;