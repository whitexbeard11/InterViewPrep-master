import express from "express";
import { deleteSession, getAllSessions, getParticularSession } from "../controllers/sessions.controller.js";
import { protectuser } from "../middleware/user.middleware.js";

const router = express.Router();

router.get('/getAllSessions',protectuser,getAllSessions)
router.get('/deleteSession/:id',protectuser,deleteSession)
router.get('/getSession/:id',protectuser,getParticularSession)

export default router;