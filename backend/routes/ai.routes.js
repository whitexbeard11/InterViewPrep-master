import express from "express";
import { generateInterviewQuestions } from "../controllers/ai.controller.js";
import { protectuser } from "../middleware/user.middleware.js";

const router = express.Router();

router.post("/ask",protectuser,generateInterviewQuestions)

export default router;