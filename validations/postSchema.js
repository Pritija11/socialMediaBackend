
import {z} from 'zod';
//create post schema
export const createPostSchema = z.object({
    body: z.object({
        content: z
            .string({
                required_error: "content is required",
                invalid_type_error: "content must be a string",
            })
            .min(1, "content cannot be empty")
            .max(500, "content must not exceed 500 characters"),          

    })
});


// update post schema
export const updatePostSchema = z.object({
    params: z.object({
        id: z.string().uuid("Invalid post ID"),
    }),
    body: z.object({
        content: z
            .string()
            .min(1, "content cannot be empty")
            .max(500, "content must not exceed 500 characters"),
            
    }),
});

// Get and Delete post schema

export const postIdSchema = z.object({
    params: z.object({
        id: z.string().uuid("Invalid post ID"),
    }),
});


