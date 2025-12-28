import express from "express";
import { createPlayer } from "../controllers/playerController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", verifyToken, isAdmin, createPlayer);

export default router;
