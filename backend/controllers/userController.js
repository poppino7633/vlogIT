import User from "../models/User.js";
import sharp from "sharp";
import {
    saveFile,
    deleteFile
} from "../services/storageService.js";

import path from "node:path";
import { uploadRoot } from "../services/storageService.js";

export async function getAvatar(req, res) {
    const user = await User.findById(req.userId)
        .select("+avatar");

    if (!user || !user.avatar)
        return res.sendStatus(404);

    const filename = path.basename(user.avatar);

    res.set("Cache-Control", "private, no-store");

    return res.sendFile(filename, {
        root: path.join(uploadRoot, "avatars")
    });
}

export async function updateAvatar(req, res) {
    if (!req.file) {
        return res.status(400).json({
            message: "No image provided"
        });
    }

    let image;

    try {
        image = await sharp(req.file.buffer, {
            limitInputPixels: 25_000_000
        })
            .rotate()
            .resize(256, 256, {
                fit: "cover"
            })
            .webp({ quality: 85 })
            .toBuffer();
    } catch {
        return res.status(400).json({
            message: "Invalid image"
        });
    }

    let avatar;

    try {
        avatar = await saveFile(image, "avatars", "webp");

        const previousUser = await User.findByIdAndUpdate(
            req.userId,
            { $set: { avatar } },
            { new: false }
        );

        if (!previousUser) {
            await deleteFile(avatar);
            return res.sendStatus(401);
        }

        await deleteFile(previousUser.avatar).catch(console.error);

        return res.json({ avatar });

    } catch (error) {
        if (avatar)
            await deleteFile(avatar).catch(console.error);

        console.error(error);

        return res.status(500).json({
            message: "Failed to update avatar"
        });
    }
}
