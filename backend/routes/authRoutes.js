import express from "express";
import { registerUser, loginUser, updateUserProfile, logoutUser, deleteUser, getAllUsers } from "../controllers/authController.js";
import { protect, admin } from "../middleware/authMiddleware.js"; 

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put("/profile", protect, updateUserProfile);
router.post("/logout", protect, logoutUser);       
router.delete("/delete", protect, deleteUser);

// Admin routes
router.get("/", admin, getAllUsers);
// router.delete("/:userId", authMiddleware, admin, deleteUser);

export default router;