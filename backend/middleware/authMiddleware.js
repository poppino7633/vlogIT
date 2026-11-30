import jwt from "jsonwebtoken";

export function authenticate(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Not authenticated"
        });
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ["HS256"] }
        );

        req.userId = decoded.userId;
        next();
    } catch {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
}
