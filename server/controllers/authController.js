import User from "../models/User.js";
import jwt from "jsonwebtoken";

// GOOGLE LOGIN
export const googleLogin = async (req, res) => {
  const { name, email, avatar } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  let user = await User.findOne({ email });

  if (!user) {
    // Create new user if not found
    user = await User.create({
      name,
      email,
      avatar,
      password: "", // No password for Google login
    });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.status(200).json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
    },
  });
};