
import { safeUserSelect } from "../utils/userSelect.js";  

// public fields of post

export const safePostSelect = {
    id: true,
    content: true,
    imageUrl: true,
    createdAt: true,
    updatedAt: true,
    author: {
        select: safeUserSelect
    },
};