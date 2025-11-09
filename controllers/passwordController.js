import prisma from "../prisma/prismaClient.js";
import statusCodes from "http-status";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import crypto from "crypto";

// send otp to email
const sendOtpEmail = async (email, otp) => {
  const transporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Your Password Reset OTP",
    text: `Your OTP for password reset is: ${otp}. It is valid for 10 minutes.`,
  };

  await transporter.sendMail(mailOptions);
};

// Generate 4-digit OTP
const generateOTP = () => {
  return crypto.randomInt(1000, 9999).toString();
};

// forgot password - generate OTP
export const forgotPassword = async (req, res) => {
  try {
      const { email } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res
        .status(statusCodes.BAD_REQUEST)
        .json({ message: "User with this email does not exist" });
    }
    const otp = generateOTP();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

    await prisma.user.update({
      where: { email },
      data: { resetOtp: otp, otpExpiry },
    });

    await sendOtpEmail(email, otp);
    return res
      .status(statusCodes.OK)
      .json({ message: "OTP sent to email successfully" });
  } catch (error) {
    console.error("Error in forgotPassword:", error);
    return res
      .status(statusCodes.INTERNAL_SERVER_ERROR)
      .json({ message: "Internal server error" });
  }
};


// resend otp
export const resendOtp = async(req, res) => {
    try {
        const { email } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
          return res
            .status(statusCodes.BAD_REQUEST)
            .json({ message: "User with this email does not exist" });
        }
        const otp = generateOTP();
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000);

        await prisma.user.update({
            where: { email },
            data: { resetOtp: otp, otpExpiry },
        });

        await sendOtpEmail(email, otp);
        return res
            .status(statusCodes.OK)
            .json({ message: "OTP resent to email successfully" });
    } catch (error) {
        console.error("Error in resendOtp:", error);
        return res
            .status(statusCodes.INTERNAL_SERVER_ERROR)
            .json({ message: "Internal server error" });
    }
}

// reset password

export const resetPassword = async (req, res) => {
    try {
        const {email, otp, newPassword, confirmPassword} = req.body;

        if (newPassword !== confirmPassword) {
            return res
                .status(statusCodes.BAD_REQUEST)
                .json({ message: "Passwords do not match" });
        }
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) {
            return res
                .status(statusCodes.BAD_REQUEST)
                .json({ message: "User with this email does not exist" });
        }

        if (user.resetOtp !== otp || new Date() > user.otpExpiry) {
            return res
                .status(statusCodes.BAD_REQUEST)
                .json({ message: "Invalid or expired OTP" });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);

        await prisma.user.update({
            where: { email },
            data: { password: hashedPassword, resetOtp: null, otpExpiry: null },
        });
        return res
            .status(statusCodes.OK)
            .json({ message: "Password reset successfully" });
    } catch (error) {
        console.error("Error in resetPassword:", error);
        return res
            .status(statusCodes.INTERNAL_SERVER_ERROR)
            .json({ message: "Internal server error" });
    }
};