import mongoose from "mongoose";
const { Schema } = mongoose;

const bookSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    condition: {
      type: String,
      enum: ["New", "Good", "Fair"],
      required: true,
    },
    genre: { type: String, default: "Other" },
    imageUrl: { type: String, required: true },
    ProImgPublicId: { type: String, required: true },
    ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    status: {
      type: String,
      enum: ["Available", "Reserved", "Exchanged"],
      default: "Available",
    },
  },
  { timestamps: true }
);

const Book = mongoose.model("Book", bookSchema, "Books");
export default Book;
