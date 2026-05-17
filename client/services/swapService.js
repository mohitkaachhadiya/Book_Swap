import { apiClient } from "./apiClient";

export const swapService = {
  create(payload) {
    return apiClient.post("/swapbook", payload);
  },
  incoming() {
    return apiClient.get("/swaprequest");
  },
  mine() {
    return apiClient.get("/swaprequest/mine");
  },
  respond(id, status) {
    return apiClient.post(`/response/${id}`, { status });
  },
};
