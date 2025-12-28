import express from "express";
import { createTeam } from "../controllers/teamController.js";
import { verifyToken, isAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", verifyToken, isAdmin, createTeam);

export default router;
