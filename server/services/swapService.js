import Book from "../models/Booksmodel.js";
import SwapRequest from "../models/SwapRequest.js";
import { ApiError } from "../utils/apiError.js";

const populateRequest = (query) =>
  query
    .populate("bookId")
    .populate("ownerId", "name email contactInfo")
    .populate("requesterId", "name email contactInfo");

export const createSwapRequest = async (requesterId, { bookId, ownerId }) => {
  if (requesterId.toString() === ownerId?.toString()) {
    throw new ApiError(400, "Cannot request your own book");
  }

  const book = await Book.findById(bookId);
  if (!book) throw new ApiError(404, "Book not found");
  if (book.status !== "Available") throw new ApiError(400, "Book is not available");

  const existingRequest = await SwapRequest.findOne({
    bookId,
    requesterId,
    status: "Pending",
  });

  if (existingRequest) throw new ApiError(409, "Swap request already pending");

  return SwapRequest.create({ bookId, ownerId, requesterId });
};

export const getIncomingRequests = async (ownerId) =>
  populateRequest(
    SwapRequest.find({ ownerId, status: "Pending" }).sort({ createdAt: -1 })
  );

export const getMyRequests = async (requesterId) =>
  populateRequest(SwapRequest.find({ requesterId }).sort({ createdAt: -1 }));

export const respondToSwapRequest = async (requestId, ownerId, status) => {
  if (!["Accepted", "Rejected"].includes(status)) {
    throw new ApiError(400, "Status must be Accepted or Rejected");
  }

  const request = await SwapRequest.findById(requestId);
  if (!request) throw new ApiError(404, "Request not found");
  if (request.ownerId.toString() !== ownerId.toString()) {
    throw new ApiError(403, "Not authorized");
  }

  request.status = status;
  await request.save();

  if (status === "Accepted") {
    await Book.findByIdAndUpdate(request.bookId, { status: "Reserved" });
    await SwapRequest.updateMany(
      { _id: { $ne: request._id }, bookId: request.bookId, status: "Pending" },
      { status: "Rejected" }
    );
  }

  return populateRequest(SwapRequest.findById(request._id));
};
