import express from 'express';
import { getUserInfo, Login, Logout, SignUp } from '../controllers/user.controllers.js';
import { protectuser } from '../middleware/user.middleware.js';
const router = express.Router();


router.post('/signup',SignUp);
router.post('/login',Login);
router.get('/logout',Logout);
router.get('/getUser',protectuser,getUserInfo);
// router.get('/check',protectuser);

export default router;