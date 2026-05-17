import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import User from "../models/usermodel.js";
import { ApiError } from "../utils/apiError.js";

export const authMiddleware = async (req, res, next) => {
  const { token } = req.cookies;
  if (!token) return next(new ApiError(401, "Please login first"));

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.id);
    if (!user) return next(new ApiError(401, "User no longer exists"));
    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(401, "Session expired, login again"));
  }
};
