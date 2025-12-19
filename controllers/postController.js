
import prisma from "../prisma/prismaClient.js";
import cloudinary from '../config/cloudinary.js';
import statusCodes from "http-status"
import { safePostSelect } from "../utils/postSelect.js";    
import { success } from "zod";

// create post 

export const createPost = async(req, res) => {
    try {
        const userId = req.user.id;
        const {content} = req.body;
        let imageUrl = null;

        if(req.file) {
            const result = await cloudinary.uploader.upload(req.file.path,{
                folder: "post_images",
                resource_type: 'image',
            });
            imageUrl = result.secure_url;
        };

        const post = await prisma.post.create({
            data:{
                content, 
                imageUrl,
                authorId: userId,
            },
            select: safePostSelect,
        });

        return res.status(statusCodes.CREATED).json({
            success: true,
            message: "Post created successfully",
            data: {post},
        });
                   
    }catch (error) {
          console.error("CreatePost error:", error); 
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to create post",
        });
    };
}

// Get post

export const getPost = async (req, res) => {
    try{
        const {id} = req.params;

        const post = await prisma.post.findUnique({
            where : {id},
            select: safePostSelect,
        });

        if(!post) {
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "Post not found",
            });
        }
        return res.status(statusCodes.OK).json({
            success: true,
            message: "Post retrieved successfully",
            data: {post},
        });
    }catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to retrieve post",
        });
    };
};

// update post

export const updatePost = async(req, res) => {
    try {
        const userId = req.user.id;
        const {id} = req.params;
        const {content} = req.body;

        const existingPost = await prisma.post.findUnique({
            where: {id},
            select: {authorId: true},
        });

        if(!existingPost) {
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "Post not found",
            });
        }
        if(existingPost.authorId !== userId) {
            return res.status(statusCodes.FORBIDDEN).json({
                success: false,
                message: "You are not authorized to update this post",
            });
        }
        const data = {};

        if(content !== undefined) {
            data.content = content;
        }

        if(req.file){
            const result = await cloudinary.uploader.upload(req.file.path,{
                folder: "post_images",
                resource_type: 'image',
            });
            data.imageUrl = result.secure_url;
        }

        if (Object,keys(data).length === 0) {
            return res.status(statusCodes.BAD_REQUEST).json({
                success: false,
                message: "No data provided for update",
            });
        }

        const post = await prisma.post.update({
            where: {id},
            data,
            select: safePostSelect,
        });

        return res.status(statusCodes.OK).json({
            success: true,
            message: "Post updated successfully",
            data: {post},
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to update post",
        });
    }
};

// delete post

export const deletePost = async (req, res) => {
    try{
        const userId = req.user.id;
        const {id} = req.params;

        const existingPost = await prisma.post.findUnique({
            where: {id},
            select: {authorId: true},
        });

        if(!existingPost) {
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "Post not found",
            });
        }
        if(existingPost.authorId !== userId) {
            return res.status(statusCodes.FORBIDDEN).json({
                success: false,
                message: "You are not authorized to delete this post",
            });
        }

        await prisma.post.delete({
            where: {id},
        });

        return res.status(statusCodes.OK).json({
            success: true,
            message: "Post deleted successfully",
        });
    } catch (error) {
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Failed to delete post",
        });
    }
};