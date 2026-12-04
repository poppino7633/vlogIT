import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { parsePhoneNumberFromString } from "libphonenumber-js";


export async function register(req, res) {
  const { username, email, phone, password } = req.body;

  const phoneNumber = typeof phone === "string"
    ? parsePhoneNumberFromString(phone, "RO")
    : undefined;

  if (!phoneNumber || !phoneNumber.isValid()) {
    return res.status(400).json({
      message: "Invalid phone number"
    });
  }

  if (
    typeof username !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    !username.trim() ||
    !email.trim() ||
    password.length < 8 ||
    Buffer.byteLength(password, "utf8") > 72
  ) {
    return res.status(400).json({
      message: "Invalid registration data"
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      username,
      email,
      phone: phoneNumber.number,
      password: hashedPassword
    });
    return res.status(201).json({
      id: user._id,
      username: user.username
    });
  } catch (error) {
    console.log(error);
    if (error.code === 11000) {
      return res.status(409).json({
        message: "User already exists"
      });
    }


    return res.status(500).json({
      message: "Registration failed"
    });
  }
}

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/"
};

export async function login(req, res) {
  const { email, password } = req.body;

  if (typeof email !== "string" ||
    typeof password !== "string") {
    return res.sendStatus(400);
  }

  const user = await User.findOne({
    email: email.trim().toLowerCase()
  }).select("+password");

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({
      message: "Invalid credentials"
    });
  }

  const token = jwt.sign(
    { userId: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "1d", algorithm: "HS256" }
  );

  res.cookie("token", token, {
    ...cookieOptions,
    maxAge: 24 * 60 * 60 * 1000
  });

  return res.json({
    id: user._id,
    username: user.username
  });
}

export function logout(req, res) {
  res.clearCookie("token", cookieOptions);
  return res.sendStatus(204);
}

export async function getMe(req, res) {
  const user = await User.findById(req.userId);

  if (!user)
    return res.sendStatus(401);

  res.set("Cache-Control", "no-store");
  return res.json(user);
}
