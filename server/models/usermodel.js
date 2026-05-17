import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    contactInfo: { type: String, trim: true },
    bio: { type: String, default: "" },
    favoriteGenres: [{ type: String }],
    location: { type: String, default: "" },
    Books: [{ type: mongoose.Schema.Types.ObjectId, ref: "Book" }],
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
