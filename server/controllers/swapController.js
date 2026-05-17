import { createSwapRequest, getIncomingRequests, getMyRequests, respondToSwapRequest } from "../services/swapService.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendSuccess } from "../utils/response.js";

export const createRequest = asyncHandler(async (req, res) => {
  const request = await createSwapRequest(req.user._id, req.body);
  return sendSuccess(res, { message: "Swap request sent", request }, 201);
});

export const incomingRequests = asyncHandler(async (req, res) => {
  const requests = await getIncomingRequests(req.user._id);
  return sendSuccess(res, { requests });
});

export const myRequests = asyncHandler(async (req, res) => {
  const requests = await getMyRequests(req.user._id);
  return sendSuccess(res, { requests });
});

export const respondToRequest = asyncHandler(async (req, res) => {
  const request = await respondToSwapRequest(req.params.id, req.user._id, req.body.status);
  return sendSuccess(res, { message: `Request ${req.body.status.toLowerCase()}`, request });
});
