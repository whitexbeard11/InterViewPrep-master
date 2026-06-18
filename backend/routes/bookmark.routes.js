import express from 'express';
import { protectuser } from '../middleware/user.middleware.js';
import { addQuestionToBookmark, deleteBookmarkQuestion, getUserBookmarks } from '../controllers/bookmark.controller.js';
const router = express.Router();

router.post('/addBookmark/:id',protectuser,addQuestionToBookmark);
router.post('/deleteBookmarkQuestion/:id',protectuser,deleteBookmarkQuestion);
router.get('/getUserBookmark',protectuser,getUserBookmarks);

export default router;