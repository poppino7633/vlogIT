import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";

import {
  updateAvatar,
  getAvatar,
  updateProfile
} from "../controllers/userController.js";

const router = Router();

router.get("/:id/avatar", getAvatar);

router.patch(
  "/me",
  authenticate,
  updateProfile
);

router.patch(
  "/me/avatar",
  authenticate,
  uploadAvatar,
  updateAvatar
);

export default router;
