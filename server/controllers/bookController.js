import { createBook, getBooks, getMyBooks, updateBookStatus, uploadBookImageResult } from "../services/bookService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const uploadImage = asyncHandler(async (req, res) => {
  const image = uploadBookImageResult(req.file);
  return sendSuccess(res, {
    message: "Image uploaded successfully",
    imageUrl: image.imageUrl,
    publicId: image.publicId,
  });
});

export const addBook = asyncHandler(async (req, res) => {
  const book = await createBook(req.user, req.body);
  return sendSuccess(res, { message: "Book added successfully", book }, 201);
});

export const listBooks = asyncHandler(async (req, res) => {
  const books = await getBooks(req.query);
  return sendSuccess(res, { books });
});

export const myBooks = asyncHandler(async (req, res) => {
  const books = await getMyBooks(req.user._id);
  return sendSuccess(res, { books });
});

export const updateMyBookStatus = asyncHandler(async (req, res) => {
  const book = await updateBookStatus(req.params.id, req.user._id, req.body.status);
  return sendSuccess(res, { message: "Book updated", book });
});
