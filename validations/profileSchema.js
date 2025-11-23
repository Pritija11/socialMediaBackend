import {z} from 'zod';

// Bio validation schema
export const bioSchema = z.object(
    {
        bio: z
            .string()
            .min(1, "Bio must not be empty")
            .max(100, "Bio must not exceed 100 characters")
            .trim()
            
    }
);

// profile picture validation schema

export const profilePicSchema = z.object({
    file: z.object({
        mimetype: z.enum(['image/jpeg', 'image/png', 'image/gif', 'image/webp']), 
        size: z.number().max(5 * 1024 * 1024, "File size must not exceed 5MB")
    })
});

