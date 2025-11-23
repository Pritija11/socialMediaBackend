
import { safeUserSelect } from "./userSelect";  

// public fields of post

export const safePostSelect = {
    id: true,
    content: true,
    imageUrl: true,
    createdAt: true,
    updatedAt: true,
    user: {
        select: safeUserSelect
    },
};