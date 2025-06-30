// routes/userRoutes.js
import express from "express";
import { saveUserDetails } from "../controllers/userController.js";

const router = express.Router();

router.put("/:id/details", saveUserDetails);

export default router;