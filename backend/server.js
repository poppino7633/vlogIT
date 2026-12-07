import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import vlogRoutes from "./routes/vlogRoutes.js";
import { uploadRoot } from "./services/storageService.js";
import path from "node:path";
import multer from "multer";

const app = express();

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRoutes);
app.use(
    "/uploads/avatars",
    express.static(path.join(uploadRoot, "avatars"))
);
app.use("/api/auth", authRoutes);
app.use("/api/vlogs", vlogRoutes);

app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        const status = err.code === "LIMIT_FILE_SIZE"
            ? 413
            : 400;

        return res.status(status).json({
            message: err.message
        });
    }

    if (err.message === "Unsupported image format") {
        return res.status(415).json({
            message: err.message
        });
    }

    console.error(err);
    return res.sendStatus(500);
});

await mongoose.connect(process.env.MONGO_URI);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
