import mongoose from "mongoose";
import fs from "node:fs/promises";

import Vlog from "../models/Vlog.js";

import {
    saveVlogVideo,
    deleteVlogFiles,
    getVlogVideoPath,
    getVlogThumbnailPath
} from "../services/storageService.js";

import {
    validateVideo,
    generateThumbnail
} from "../services/videoService.js";

export async function createVlog(req, res, next) {
    let vlog = null;
    let saved = false;

    const tempPath = req.file?.path;

    try {
        if (!tempPath) {
            return res.status(400).json({
                message: "Video is required"
            });
        }

        const { title, description } = req.body;

        let tags;

        try {
            tags = JSON.parse(req.body.tags ?? "[]");

            if (!Array.isArray(tags) ||
                tags.some(tag => typeof tag !== "string")) {
                throw new Error("Invalid tags");
            }

            tags = [...new Set(
                tags.map(tag => tag.trim().toLowerCase())
                    .filter(Boolean)
            )];
        } catch {
            return res.status(400).json({
                message: "Invalid tags"
            });
        }

        let videoMetadata;

        try {
            videoMetadata = await validateVideo(tempPath);
        } catch (err) {
            if (err.code === "ENOENT") {
                throw err;
            }

            return res.status(400).json({
                message: "Invalid or unsupported video"
            });
        }

        vlog = new Vlog({
            title,
            description,
            tags,
            author: req.userId,

            duration: videoMetadata.duration,
            width: videoMetadata.width,
            height: videoMetadata.height
        });

        await vlog.validate();

        await saveVlogVideo(vlog._id, tempPath);

        await generateThumbnail(
            getVlogVideoPath(vlog._id),
            getVlogThumbnailPath(vlog._id),
            videoMetadata.duration
        );

        await vlog.save();

        saved = true;

        return res.status(201).json(vlog);

    } catch (err) {
        if (err instanceof mongoose.Error.ValidationError) {
            return res.status(400).json({
                message: err.message
            });
        }

        next(err);

    } finally {
        if (tempPath) {
            await fs.rm(tempPath, { force: true })
                .catch(console.error);
        }

        if (vlog && !saved) {
            await deleteVlogFiles(vlog._id)
                .catch(console.error);
        }
    }
}

export async function getVlogs(req, res, next) {
    try {
        const vlogs = await Vlog.find()
            .populate("author", "username avatar")
            .sort({ createdAt: -1 });

        return res.json(vlogs);
    } catch (err) {
        next(err);
    }
}

export async function getVlog(req, res, next) {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid vlog ID"
            });
        }

        const vlog = await Vlog.findById(id)
            .populate("author", "username avatar");

        if (!vlog) {
            return res.status(404).json({
                message: "Vlog not found"
            });
        }

        return res.json(vlog);
    } catch (err) {
        next(err);
    }
}

async function serveVlogFile(req, res, next, getPath) {
    try {
        const { id } = req.params;

        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid vlog ID"
            });
        }

        const vlog = await Vlog.findById(id)
            .select("_id")
            .lean();

        if (!vlog) {
            return res.status(404).json({
                message: "Vlog not found"
            });
        }

        res.sendFile(getPath(vlog._id), (err) => {
            if (err) {
                next(err);
            }
        });
    } catch (err) {
        next(err);
    }
}

export function getVlogVideo(req, res, next) {
    return serveVlogFile(
        req, res, next, getVlogVideoPath
    );
}

export function getVlogThumbnail(req, res, next) {
    return serveVlogFile(
        req, res, next, getVlogThumbnailPath
    );
}
