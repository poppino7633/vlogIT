import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import mongoose from "mongoose";

export const uploadRoot = path.resolve("uploads");

export async function saveFile(buffer, directory, extension) {
    const filename = `${randomUUID()}.${extension}`;
    const folder = path.join(uploadRoot, directory);

    await fs.mkdir(folder, { recursive: true });

    await fs.writeFile(
        path.join(folder, filename),
        buffer
    );

    return `/uploads/${directory}/${filename}`;
}

export async function deleteFile(url) {
    if (!url || !url.startsWith("/uploads/"))
        return;

    const relativePath = url.slice("/uploads/".length);
    const filePath = path.resolve(uploadRoot, relativePath);

    if (!filePath.startsWith(uploadRoot + path.sep))
        throw new Error("Invalid file path");

    await fs.rm(filePath, { force: true });
}

export const vlogRoot = path.join(uploadRoot, "vlogs");

export const vlogTempRoot = path.join(uploadRoot, "temp");

export function getVlogDirectory(id) {
    if (!mongoose.isObjectIdOrHexString(id)) {
        throw new Error("Invalid vlog ID");
    }

    return path.join(vlogRoot, id.toString().toLowerCase());
}

export function getVlogVideoPath(id) {
    return path.join(getVlogDirectory(id), "video.mp4");
}

export function getVlogThumbnailPath(id) {
    return path.join(getVlogDirectory(id), "thumbnail.webp");
}

export async function saveVlogVideo(id, tempPath) {
    await fs.mkdir(getVlogDirectory(id), {
        recursive: true
    });

    await fs.rename(tempPath, getVlogVideoPath(id));
}

export async function deleteVlogFiles(id) {
    await fs.rm(getVlogDirectory(id), {
        recursive: true,
        force: true
    });
}

export function getAvatarPath(url) {
    const prefix = "/uploads/avatars/";

    if (typeof url !== "string" || !url.startsWith(prefix)) {
        throw new Error("Invalid avatar path");
    }

    const filename = url.slice(prefix.length);

    if (!/^[a-f0-9-]{36}\.(jpg|jpeg|png|webp)$/i.test(filename)) {
        throw new Error("Invalid avatar filename");
    }

    return path.join(uploadRoot, "avatars", filename);
}
