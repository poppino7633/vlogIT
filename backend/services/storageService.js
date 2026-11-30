import fs from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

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
