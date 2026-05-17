import { ApiError } from "../utils/apiError.js";

export const validateRequired = (fields, source = "body") => (req, res, next) => {
  const missing = fields.filter((field) => {
    const value = req[source]?.[field];
    return value === undefined || value === null || value === "";
  });

  if (missing.length) return next(new ApiError(400, `Missing required fields: ${missing.join(", ")}`));
  next();
};
