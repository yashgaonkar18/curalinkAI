import express from "express";
import { handleQuery } from "../controllers/queryController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/query", protect, handleQuery);

export default router;