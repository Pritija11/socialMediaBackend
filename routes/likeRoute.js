import express from 'express';
import {
    toggleLike,
    getPostLikes,
} from '../controllers/likeController.js';
import { authenticate } from '../Middlewares/authMiddleware.js';

const router = express.Router();

// like/ unlike a post
router.post("/posts/:postId/like", authenticate, toggleLike);

// get likes for a post
router.get("/posts/:postId/likes", authenticate, getPostLikes);

export default router;

