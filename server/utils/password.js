import crypto from "crypto";

const iterations = 100000;
const keyLength = 64;
const digest = "sha512";

export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, iterations, keyLength, digest).toString("hex");
  return `pbkdf2$${iterations}$${salt}$${hash}`;
};

export const verifyPassword = (password, storedPassword) => {
  if (!storedPassword?.startsWith("pbkdf2$")) return password === storedPassword;
  const [, storedIterations, salt, storedHash] = storedPassword.split("$");
  const hash = crypto.pbkdf2Sync(password, salt, Number(storedIterations), keyLength, digest).toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(storedHash));
};
