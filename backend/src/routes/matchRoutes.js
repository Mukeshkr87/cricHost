import express from "express";
import { createMatch } from "../controllers/matchController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";
import { updateScore } from "../controllers/matchController.js";


const router = express.Router();

router.post("/create", verifyToken, isAdmin, createMatch);
router.put("/update-score/:matchId", verifyToken, isAdmin, updateScore);

export default router;
