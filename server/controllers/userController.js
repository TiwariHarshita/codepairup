import User from "../models/User.js";

export const saveUserDetails = async (req, res) => {
  const userId = req.params.id;
  const {
    name,
    dob,
    skillLevel,
    preferredLanguage,
    availability,
    interests,
    github,
    linkedin,
  } = req.body;

  try {
    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        name,
        dob,
        skillLevel,
        preferredLanguage,
        availability,
        interests: interests?.split(",").map((i) => i.trim()),
        github,
        linkedin,
      },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    res.json({
      message: "User details saved successfully",
      user: updatedUser,
    });
  } catch (err) {
    console.error("Error saving user details:", err.message);
    res.status(500).json({ message: "Server error" });
  }
};