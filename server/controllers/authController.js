import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const googleLogin = async (req, res) => {
  const { name, email, avatar } = req.body;

  if (!email) return res.status(400).json({ message: "Email is required" });

  let user = await User.findOne({ email });

  if (!user) {
   
    user = await User.create({
      name,
      email,
      avatar,
      password: "", 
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