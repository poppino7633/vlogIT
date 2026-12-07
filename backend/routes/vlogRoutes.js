import express from "express";

import {
    createVlog,
    getVlogs,
    getVlog,
    getVlogVideo,
    getVlogThumbnail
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

export default router;
