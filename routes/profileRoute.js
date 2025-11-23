
import express from 'express';
import {authenticate} from '../middlewares/authMiddleware.js';
import upload from "../Middlewares/uploadMiddleware.js";
import {updateBio, updateProfilePicture, getProfile, deleteBio, deleteProfilePicture} from '../controllers/profileController.js';
import {validateBio, validateProfilePic} from '../validations/profileValidator.js';
import multer from 'multer';

const router = express.Router();

// Route to get profile
router.get('/', authenticate, getProfile);

// Route to update bio
router.patch('/bio', authenticate, validateBio,updateBio);

// Route to delete bio
router.delete('/deletebio', authenticate, deleteBio);

// Route to update profile picture
router.patch('/profilePicture', authenticate, validateProfilePic, upload.single('profilePicture'), updateProfilePicture);

// Route to delete profile picture
router.delete('/deleteprofilepicture', authenticate, deleteProfilePicture);

export default router;