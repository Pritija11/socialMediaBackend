import jwt from "jsonwebtoken";
import  statusCodes  from "http-status";
import prisma from "../prisma/prismaClient.js";


export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  try {
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json({ 
          success: false,
          message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (!payload || !payload.userId) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json({ 
          success: false,
          message: "Invalid token" });
    }
// fetching user from DB 
    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });
    if (!user) {
      return res
        .status(statusCodes.UNAUTHORIZED)
        .json({ 
          success: false,
          message: "User not found" });
    }
    req.user = user;
    next();
  } catch (err) {
    return res
      .status(statusCodes.UNAUTHORIZED)
      .json({ 
        success: false,
        message: "Token expired or invalid" });
  }
};
