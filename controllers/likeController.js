
import express from 'express';
import statusCodes from "http-status";
import { safeLikeSelect } from '../utils/likeSelect.js';
import prisma from "../prisma/prismaClient.js";
import { success } from 'zod';
import { ca } from 'zod/locales';


// like/ unlike a post

export const toggleLike = async (req, res) => {
    try{
        const userId = req.user.id;
        const {postId} = req.params;

        // check if post exists
        const post = await prisma.post.findUnique({
            where: {id: postId},
            select: {id: true}
        });

        if (!post){
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "post not found"
            });
        }

        // check if user has already liked the post
        const existingLike = await prisma.like.findUnique({
            where: {
                userId_postId: {
                    userId: userId,
                    postId: postId,
                },
            },
            select: {id: true}
        });
         
        // if already liked, unlike the post
        if (existingLike) {
            await prisma.like.delete({
                where: {id: existingLike.id},
            });

            return res.status(statusCodes.OK).json({
                success: true,
                message: "post unliked successfully",
                data: {liked: false},
            });
        }
          
        // else like the post
        const like = await prisma.like.create({
            data: {
                userId: userId,
                postId: postId,
            },
            select: safeLikeSelect,
        });
        return res.status(statusCodes.CREATED).json({            success: true,
            message: "post liked successfully",
            data: {liked: true, like: like},
        });
            
        
    }catch (error) {
        console.error("Error in toggleLike:", error);
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error",
        });
    }
};

// get all likes for a post 
export const getPostLikes = async(req, res) => {
    try{
        const {postId} = req.params;

        // check if post exists
        const post = await prisma.post.findUnique({
            where: {id: postId},
            select: {id: true}
        });

        if(!post){
            return res.status(statusCodes.NOT_FOUND).json({
                success: false,
                message: "post not found"
            });
        }

        const likes = await prisma.like.findMany({
            where: {postId: postId},
            select: safeLikeSelect,
            orderBy: {createdAt: 'desc'},
        });
        return res.status(statusCodes.OK).json({
            success: true,
            message: "likes fetched successfully",
            data: {
                count: likes.length,
                likes: likes,
            },
        });
       
    } catch (error) {
        console.error("Error in getPostLikes:", error);
        return res.status(statusCodes.INTERNAL_SERVER_ERROR).json({
            success: false,
            message: "Internal server error",
        });
    }
};