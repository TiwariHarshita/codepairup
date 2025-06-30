import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  avatar: String,
  password: String, 

  skillLevel: { type: String, enum: ["beginner", "intermediate", "advanced"] },
  preferredLanguages: [String],
  interests: [String],


  streak: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  sessionsCompleted: { type: Number, default: 0 },
  isOnline: { type: Boolean, default: false },
  bio: String,
  githubLink: String,
  leetcodeProfile: String,
  lastMatchedUserIds: [String],
}, {
  timestamps: true
});

const User = mongoose.model("User", userSchema);
export default User;