import express from "express";
import {
  sendMessage,
  getMessages,
} from "../controllers/message.controller.js";
import { authenticateUser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/", authenticateUser, sendMessage);
router.get("/:userId", authenticateUser, getMessages);

export default router;