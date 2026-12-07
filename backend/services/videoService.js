import { execFile } from "node:child_process";
import { promisify } from "node:util";
import fs from "node:fs/promises";

const execFileAsync = promisify(execFile);

export async function validateVideo(videoPath) {
    const { stdout } = await execFileAsync("ffprobe", [
        "-v", "error",
        "-show_format",
        "-show_streams",
        "-of", "json",
        videoPath
    ], {
        timeout: 15000
    });

    const metadata = JSON.parse(stdout);

    const video = metadata.streams?.find(
        stream => stream.codec_type === "video"
            && !stream.disposition?.attached_pic
    );

    const audio = metadata.streams?.filter(
        stream => stream.codec_type === "audio"
    ) ?? [];

    const duration = Number(metadata.format?.duration);

    if (!video) {
        throw new Error("File contains no video stream");
    }

    if (!Number.isFinite(duration) || duration <= 0) {
        throw new Error("Invalid video duration");
    }

    if (!metadata.format?.format_name?.split(",").includes("mp4")) {
        throw new Error("Unsupported container format");
    }

    if (video.codec_name !== "h264") {
        throw new Error("Unsupported video codec");
    }

    if (audio.some(stream => stream.codec_name !== "aac")) {
        throw new Error("Unsupported audio codec");
    }

    return {
        duration,
        width: video.width,
        height: video.height
    };
}

export async function generateThumbnail(
    videoPath,
    thumbnailPath,
    duration
) {
    const timestamp = Math.min(1, duration / 2);

    await execFileAsync("ffmpeg", [
        "-nostdin",
        "-v", "error",
        "-y",
        "-ss", timestamp.toString(),
        "-i", videoPath,
        "-map", "0:V:0",
        "-frames:v", "1",
        "-vf", "scale=640:-2",
        thumbnailPath
    ], {
        timeout: 30000
    });

    const thumbnail = await fs.stat(thumbnailPath);

    if (thumbnail.size === 0) {
        throw new Error("Thumbnail generation failed");
    }
}
