import express from 'express';
import { getDetailedAnswer } from '../controllers/question.controller.js';
import { protectuser } from '../middleware/user.middleware.js';
const router = express.Router();


router.get('/detailedAnswer/:id',protectuser,getDetailedAnswer)


export default router;