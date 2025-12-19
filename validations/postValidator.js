
import { StatusCodes } from "http-status-codes";




export const validate = (schema) => (req, res, next) => {
    try{
        schema.parse({
            body: req.body,
            params: req.params,
            query: req.query,
        });
        next();
    } catch (error) {
        if (error.name === "zodError"){
        return res.status(StatusCodes.BAD_REQUEST).json({
            success: false,
            message: "Validation Error",
            errors: error.errors,
        });
        }
    };
    
};
