import express from "express";
import { createTournament } from "../controllers/tournamentController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", verifyToken, isAdmin, createTournament);

export default router;
