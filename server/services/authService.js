import jwt from "jsonwebtoken";
import { env, isProduction } from "../config/env.js";
import User from "../models/usermodel.js";
import { ApiError } from "../utils/apiError.js";
import { hashPassword, verifyPassword } from "../utils/password.js";

export const authCookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

const createToken = (user) =>
  jwt.sign({ id: user._id }, env.jwtSecret, { expiresIn: "7d" });

export const sanitizeUser = (user) => {
  const safeUser = typeof user.toObject === "function" ? user.toObject() : { ...user };
  delete safeUser.password;
  return safeUser;
};

export const registerUser = async ({ name, email, password, contactInfo }) => {
  const existingUser = await User.findOne({ email });
  if (existingUser) throw new ApiError(409, "User already exists");

  const user = await User.create({
    name,
    email,
    password: hashPassword(password),
    contactInfo,
  });

  return { user: sanitizeUser(user), token: createToken(user) };
};

export const loginUser = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user || !verifyPassword(password, user.password)) {
    throw new ApiError(401, "Invalid email or password");
  }

  return { user: sanitizeUser(user), token: createToken(user) };
};

export const getProfile = async (userId) => {
  const user = await User.findById(userId)
    .select("-password")
    .populate({ path: "Books", options: { sort: { createdAt: -1 } } });

  if (!user) throw new ApiError(404, "User not found");
  return user;
};

export const updateProfile = async (userId, payload) => {
  const allowedFields = ["name", "contactInfo", "bio", "favoriteGenres", "location"];
  const update = {};

  allowedFields.forEach((field) => {
    if (payload[field] !== undefined) update[field] = payload[field];
  });

  const user = await User.findByIdAndUpdate(userId, update, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!user) throw new ApiError(404, "User not found");
  return user;
};
