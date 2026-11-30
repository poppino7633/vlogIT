import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { uploadAvatar } from "../middleware/uploadMiddleware.js";
import { updateAvatar } from "../controllers/userController.js";

const router = Router();

router.patch(
    "/me/avatar",
    authenticate,
    uploadAvatar,
    updateAvatar
);


export default router;
