
import {safeUserSelect} from '../utils/userSelect.js';

export const safeLikeSelect = {
    id: true,
    createdAt: true,
    user: {
        select: safeUserSelect
    }
};