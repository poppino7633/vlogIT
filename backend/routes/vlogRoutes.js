import express from "express";

import {
    createVlog,
    getVlogs,
    getVlog,
    getVlogVideo,
    getVlogThumbnail,
    updateVlog,
    deleteVlog
} from "../controllers/vlogController.js";

import {
    authenticate
} from "../middleware/authMiddleware.js";

import {
    uploadVideo
} from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.get("/", getVlogs);

router.get("/:id", getVlog);

router.get("/:id/video", getVlogVideo);

router.get("/:id/thumbnail", getVlogThumbnail);

router.post(
    "/",
    authenticate,
    uploadVideo,
    createVlog
);

router.patch("/:id", authenticate, updateVlog);

router.delete("/:id", authenticate, deleteVlog);

export default router;
