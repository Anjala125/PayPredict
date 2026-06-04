import express from "express";
import {
  predictSalary,
  getPredictionHistory,
  getRelatedTitles,
} from "../controllers/predictionController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/predict", protect, predictSalary);
router.get("/history", protect, getPredictionHistory);
router.post("/related-titles", protect, getRelatedTitles);

export default router;