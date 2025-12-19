import express from "express";
import upload from "../Middlewares/uploadMiddleware.js";
import { validate } from "../validations/postValidator.js";
import {
    createPostSchema,
    updatePostSchema,
    postIdSchema,
} from "../validations/postSchema.js";

import {
    createPost,
    getPost,
    updatePost,
    deletePost,
} from "../controllers/postController.js";

import { authenticate } from "../Middlewares/authMiddleware.js";

const router = express.Router();

router.post("/createPost", authenticate, upload.single("image"), validate(createPostSchema), createPost);

router.get("/getPost/:id", authenticate, validate(postIdSchema), getPost);

router.put("/updatePost/:id", authenticate, validate(updatePostSchema), updatePost);

router.delete("/deletePost/:id", authenticate, validate(postIdSchema), deletePost);

export default router;