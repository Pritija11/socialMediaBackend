
import prisma from "../prisma/prismaClient.js";
import cloudinary from '../config/cloudinary.js';
import statusCodes from "http-status"
import { safeUserSelect } from "../utils/userSelect.js";
// get profile

export const getProfile = async(req, res) => {
    try{
        const userId = req.user.id;

        const user = await prisma.user.findUnique({
            where: {id: userId},
            select: safeUserSelect,
        });

                
        if(!user){
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "User not found",
            });
        }

        
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Profile fetched successfully",
            data: {user},
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to fetch profile",
        });
    }
};

// update bio
export const updateBio = async (req, res) => {
    try {
        const {bio} = req.body;
        const userId = req.user.id;

        const user = await prisma.user.update({
            where: {id: userId},
            data: {bio},
            select: safeUserSelect,
        });

      
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Bio updated successfully",
            data: { user }, 
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to update bio",});
    }
};

// Delete bio

export const deleteBio = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await prisma.user.update({
            where: {id: userId},
            data: {bio: null},
            select: safeUserSelect,
        });
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Bio deleted successfully",
            data: { user },
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to delete bio",
        });
    }
}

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
            select: safeUserSelect,
        });

        

        return res.status(statusCodes.OK).json({
            success: true,
            message: "Profile picture updated successfully",
            data: { user },
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false, 
            message: "Failed to update profile picture",
        });
    }
};

// delete profile picture

export const deleteProfilePicture = async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await prisma.user.update({
            where: {id: userId},
            data: {profilePicture: null},
            select: safeUserSelect,
        });
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Profile picture deleted successfully",
            data: { user },
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to delete profile picture",
        });
    }
}