import Book from "../models/Booksmodel.js";
import User from "../models/usermodel.js";
import { ApiError } from "../utils/apiError.js";

export const uploadBookImageResult = (file) => {
  if (!file) throw new ApiError(400, "No file uploaded");
  return { imageUrl: file.path, publicId: `${file.filename}` };
};

export const createBook = async (owner, payload) => {
  const book = await Book.create({
    title: payload.title,
    author: payload.author,
    description: payload.description,
    condition: payload.condition,
    genre: payload.genre || "Other",
    imageUrl: payload.imageUrl,
    ProImgPublicId: payload.ProImgPublicId,
    status: payload.status || "Available",
    ownerId: owner._id,
  });

  owner.Books.addToSet(book._id);
  await owner.save();

  return book;
};

export const getBooks = async ({ search = "", genre = "", condition = "" } = {}) => {
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { author: { $regex: search, $options: "i" } },
    ];
  }

  if (genre) query.genre = genre;
  if (condition) query.condition = condition;

  return Book.find(query)
    .populate("ownerId", "name email contactInfo location")
    .sort({ createdAt: -1 });
};

export const getMyBooks = async (ownerId) =>
  Book.find({ ownerId }).sort({ createdAt: -1 });

export const updateBookStatus = async (bookId, ownerId, status) => {
  const book = await Book.findOneAndUpdate(
    { _id: bookId, ownerId },
    { status },
    { new: true, runValidators: true }
  );

  if (!book) throw new ApiError(404, "Book not found");
  return book;
};
