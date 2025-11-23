import statusCodes from "http-status";
import {bioSchema, profilePicSchema} from '../validations/profileSchema.js';

//validate bio
export const validateBio = (req, res, next) => {
    try {
        bioSchema.parse(req.body);
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({ error: error.errors });
    }
};

// vlaidate profile picture

export const validateProfilePic = (req, res, next) => {
    try {
        profilePicSchema.parse(req.file);
        next();
    } catch (error) {
        res.status(statusCodes.BAD_REQUEST).json({ error: error.errors });
    }
};