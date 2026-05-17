import express from "express";
import authRoutes from "./authRoutes.js";
import bookRoutes from "./bookRoutes.js";
import swapRoutes from "./swapRoutes.js";

const router = express.Router();

router.use(authRoutes);
router.use(bookRoutes);
router.use(swapRoutes);

export default router;
