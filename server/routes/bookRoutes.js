import express from "express";
import { addBook, listBooks, myBooks, updateMyBookStatus, uploadImage } from "../controllers/bookController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { uploadBookImage } from "../middleware/uploadMiddleware.js";
import { validateRequired } from "../middleware/validateRequest.js";

const router = express.Router();

router.get("/books", listBooks);
router.get("/books/mine", authMiddleware, myBooks);
router.post(
  "/addbook",
  authMiddleware,
  validateRequired(["title", "author", "condition", "imageUrl", "ProImgPublicId"]),
  addBook
);
router.patch("/books/:id/status", authMiddleware, validateRequired(["status"]), updateMyBookStatus);
router.post("/upload", authMiddleware, uploadBookImage, uploadImage);

export default router;
