
import express from 'express';
import {authenticate} from '../middlewares/authMiddleware.js';
import upload from "../Middlewares/uploadMiddleware.js";
import {updateBio, updateProfilePicture} from '../controllers/profileController.js';
import multer from 'multer';

const router = express.Router();

// Route to update bio
router.put('/bio', authenticate, updateBio);

// Route to update profile picture
router.put('/profile-picture', authenticate, upload.single('profilePicture'), updateProfilePicture);

export default router;