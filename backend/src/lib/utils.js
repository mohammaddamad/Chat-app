import jwt from "jsonwebtoken";

export const generateToken = (userId, res) => {
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",});
    // به عنوان کوکی به یوزر میفرستیم فقط برای 7 روز 
    res.cookie("jwt",token, {
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true , //  جلوی حمله اسکریپت بین سایتی میگیره
        sameSite: "strict",
        secure: process.env.NODE_ENV !== "development",
    })

    return token;
}