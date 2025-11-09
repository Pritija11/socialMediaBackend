
import { forgotPasswordSchema, resetPasswordSchema } from "../validations/passwordSchema.js";
import statusCodes from "http-status";

export const validateForgotPassword = (req, res, next) => {
    try{
        forgotPasswordSchema.parse(req.body);
        next();
    }catch (error) {
        return res.status(statusCodes.BAD_REQUEST).json({
            status: 'error',
            message: error.errors[0].message,
        });
    }
};

export const validateResetPassword = (req, res, next) => {
    try{
        resetPasswordSchema.parse(req.body);
        next();
    }catch (error) {
        return res.status(statusCodes.BAD_REQUEST).json({
            status: 'error',
             message: error?.errors?.[0]?.message || 'Invalid request data',
        });
    }
};

