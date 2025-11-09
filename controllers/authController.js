
import prisma from "../prisma/prismaClient.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import statusCodes from "http-status";


// userRegister

export const register = async (req, res) => {
    try{
    const {name, email, password} = req.body;
    // check if user exists
    const existingUser = await prisma.user.findUnique({where: {email}});
    if (existingUser) {
        return res
        .status(statusCodes.BAD_REQUEST)
        .json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await prisma.user.create({
        data: {
            name, 
            email,
            password: hashedPassword,
        },
    });

    // generate JWT token
    const token = jwt.sign(
        { userId: user.id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    return res.status(statusCodes.CREATED).json({ 
        message: "User registered successfully",
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
    });
 } catch (error) {
        console.error("Error registering user:", error);
        return res
        .status(statusCodes.INTERNAL_SERVER_ERROR)
        .json({ message: "Internal server error" });
    }

};

// userLogin

export const login  = async(req, res) => {
    try{
        const {email, password} = req.body;

        // check if user exists
        const user = await prisma.user.findUnique({where: {email}});
        if (!user) {
            return res
            .status(statusCodes.NOT_FOUND)
            .json({ message: "User not found" });
        }
        // compare password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res
            .status(statusCodes.UNAUTHORIZED)
            .json({ message: "Invalid password" });
        }
        // generate JWT token
        const token = jwt.sign({
            userId: user.id,
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        return res.status(statusCodes.OK).json({
            message: "User logged in successfully",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
            token,
        });
    } catch (error) {
        console.error("Error logging in user:", error);
        return res
        .status(statusCodes.INTERNAL_SERVER_ERROR)
        .json({ message: "Internal server error" });
    };
}