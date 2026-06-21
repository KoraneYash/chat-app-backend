import express from "express";
import { getCurrentUser, loginUser, registerUser } from "../controllers/auth.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/me", authenticateUser, getCurrentUser);

export default router;
