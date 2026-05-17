import express from "express";
import { createRequest, incomingRequests, myRequests, respondToRequest } from "../controllers/swapController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { validateRequired } from "../middleware/validateRequest.js";

const router = express.Router();

router.post("/swapbook", authMiddleware, validateRequired(["bookId", "ownerId"]), createRequest);
router.get("/swaprequest", authMiddleware, incomingRequests);
router.get("/swaprequest/mine", authMiddleware, myRequests);
router.post("/responce/:id", authMiddleware, validateRequired(["status"]), respondToRequest);
router.post("/response/:id", authMiddleware, validateRequired(["status"]), respondToRequest);

export default router;
