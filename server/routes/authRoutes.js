import express from "express";
import { login, logout, me, register, updateMe } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequired } from "../middleware/validateRequest.js";

const router = express.Router();

router.post("/register", validateRequired(["name", "email", "password", "contactInfo"]), register);
router.post("/login", validateRequired(["email", "password"]), login);
router.post("/logout", logout);
router.get("/me", authMiddleware, me);
router.put("/me", authMiddleware, updateMe);

export default router;
