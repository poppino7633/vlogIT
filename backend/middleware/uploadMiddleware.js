import multer from "multer";
import fs from "node:fs/promises";
import { randomUUID } from "node:crypto";
import { vlogTempRoot } from "../services/storageService.js";

export const uploadAvatar = multer({
    storage: multer.memoryStorage(),

    limits: {
        fileSize: 5 * 1024 * 1024,
        files: 1
    },

    fileFilter: (req, file, cb) => {
        const allowed = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowed.includes(file.mimetype)) {
            return cb(new Error("Unsupported image format"));
        }

        cb(null, true);
    }
}).single("avatar");

const videoStorage = multer.diskStorage({
    destination: (req, file, cb) => {
        fs.mkdir(vlogTempRoot, { recursive: true })
            .then(() => cb(null, vlogTempRoot))
            .catch(cb);
    },

    filename: (req, file, cb) => {
        cb(null, `${randomUUID()}.mp4`);
    }
});

export const uploadVideo = multer({
    storage: videoStorage,

    limits: {
        fileSize: 100 * 1024 * 1024,
        files: 1,
        fields: 3,
        fieldSize: 16 * 1024
    },

    fileFilter: (req, file, cb) => {
        if (file.mimetype !== "video/mp4") {
            return cb(new Error("Unsupported video format"));
        }

        cb(null, true);
    }
}).single("video");
