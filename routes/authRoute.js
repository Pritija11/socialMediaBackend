
import express from 'express';
import {register, login} from '../controllers/authController.js';
import {forgotPassword, resendOtp, resetPassword} from '../controllers/passwordController.js';  
import { userValidator } from '../validations/authValidator.js';
import { validateForgotPassword, validateResetPassword } from '../validations/passwordValidator.js';


const router = express.Router();

// Register route
router.post('/register', userValidator, register);

// Login route
router.post('/login', userValidator, login);

// Forgot Password route
router.post('/forgot-password', validateForgotPassword, forgotPassword);

// Resend OTP route
router.post('/resend-otp', validateForgotPassword, resendOtp);

// Reset Password route
router.post('/reset-password', validateResetPassword, resetPassword);

export default router;