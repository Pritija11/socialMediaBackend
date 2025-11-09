
import {z} from "zod";

export const forgotPasswordSchema = z.object({
    email: z.string()
    .email('Invalid email address')
    .refine((email) => email.endsWith('@gmail.com'), {
        message: 'Email must be from the domain @gmail.com',
    }),
});

export const resetPasswordSchema = z.object({
    email: z.string()
    .email('Invalid email address')
    .refine((email) => email.endsWith('@gmail.com'), {
        message: 'Email must be from the domain @gmail.com',
    }),
    otp: z.string().length(4, 'Invalid OTP'),
    newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
    confirmPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters long'),
});