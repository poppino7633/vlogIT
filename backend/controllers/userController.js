import User from "../models/User.js";
import sharp from "sharp";
import {
  saveFile,
  deleteFile
} from "../services/storageService.js";

import mongoose from "mongoose";
import { getAvatarPath } from "../services/storageService.js";

export async function getAvatar(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.isObjectIdOrHexString(id)) {
      return res.status(400).json({
        message: "Invalid user ID"
      });
    }

    const user = await User.findById(id)
      .select("avatar")
      .lean();

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    if (!user.avatar) {
      return res.status(404).json({
        message: "User has no avatar"
      });
    }

    res.sendFile(getAvatarPath(user.avatar), {
      cacheControl: false,
      headers: {
        "Cache-Control": "no-cache"
      }
    }, (err) => {
      if (err) next(err);
    });

  } catch (err) {
    next(err);
  }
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

export async function updateProfile(req, res) {
  const { username } = req.body ?? {};

  if (typeof username !== "string" || !username.trim()) {
    return res.status(400).json({
      message: "Invalid username"
    });
  }

  try {
    const user = await User.findByIdAndUpdate(
      req.userId,
      {
        $set: {
          username: username.trim()
        }
      },
      {
        new: true,
        runValidators: true
      }
    );

    if (!user) {
      return res.sendStatus(401);
    }

    return res.json(user);

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Username already taken"
      });
    }

    console.error(error);

    return res.status(500).json({
      message: "Failed to update profile"
    });
  }
}
