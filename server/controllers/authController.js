import { authCookieOptions, getProfile, loginUser, registerUser, updateProfile } from "../services/authService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const register = asyncHandler(async (req, res) => {
  const { user, token } = await registerUser(req.body);
  res.cookie("token", token, authCookieOptions);
  return sendSuccess(res, { message: "Registered successfully", user }, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await loginUser(req.body);
  res.cookie("token", token, authCookieOptions);
  return sendSuccess(res, { message: "Login successful", user });
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie("token", authCookieOptions);
  return sendSuccess(res, { message: "Logged out" });
});

export const me = asyncHandler(async (req, res) => {
  const user = await getProfile(req.user._id);
  return sendSuccess(res, { user });
});

export const updateMe = asyncHandler(async (req, res) => {
  const user = await updateProfile(req.user._id, req.body);
  return sendSuccess(res, { message: "Profile updated", user });
});
