// routes/userRoutes.js
import express from "express";
import { saveUserDetails } from "../controllers/userController.js";
// import protect from '../middleware/authMiddleware.js';
const router = express.Router();

router.put("/:id/details", saveUserDetails);
// router.post("/profile/update", protect, updateProfileInfo); 

export default router;