
import { registerSchema, loginSchema } from "../validations/authSchema.js";
import statusCodes from "http-status";

export const userValidator = (req, res, next) => {
  try {
    if (req.path.includes('register')) {
      registerSchema.parse(req.body);
    } else if (req.path.includes('login')) {
      loginSchema.parse(req.body);
    }
    next();
  } catch (err) {
    // Zod error handling
    const message = err.errors ? err.errors[0].message : 'Invalid request data';
    return res.status(statusCodes.BAD_REQUEST).json({ message });
  }
};
