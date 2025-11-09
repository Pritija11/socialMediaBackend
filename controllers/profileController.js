
import prisma from "../prisma/prismaClient.js";
import cloudinary from '../config/cloudinary.js';
import statusCodes from "http-status"
import { success } from "zod";

// update bio
export const updateBio = async (req, res) => {
    try {
        const {bio} = req.body;
        const userId = req.user.id;

        const user = await prisma.user.update({
            where: {id: userId},
            data: {bio},
        });

        const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio,
      profilePicture: user.profilePicture,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Bio updated successfully",
            data: { user: safeUser },
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to update bio",});
    }
};

// update profile picture

export const updateProfilePicture = async (req, res) => {
    try {
        const userId = req.user.id;
        if (!req.file) {
            return res.status(statusCodes.BAD_REQUEST).json({
                success: false,
                message: "No file uploaded"});
        }
// Upload image to Cloudinary
        const result = await cloudinary.uploader.upload(req.file.path,{
            folder: 'profile_pictures',
            resource_type: 'image',
        });

        const user = await prisma.user.update({
            where: {id: userId},
            data: {profilePicture: result.secure_url},
        });

        const safeUser = {
      id: user.id,
      name: user.name,
      email: user.email,
      bio: user.bio,
      profilePicture: user.profilePicture,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };

        return res.status(statusCodes.OK).json({
            success: true,
            message: "Profile picture updated successfully", user: safeUser});
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false, 
            message: "Failed to update profile picture",
        });
    }
};