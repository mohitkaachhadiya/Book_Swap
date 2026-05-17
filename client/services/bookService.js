import { apiClient } from "./apiClient";

export const bookService = {
  list(params = {}) {
    return apiClient.get("/books", { params });
  },
  mine() {
    return apiClient.get("/books/mine");
  },
  create(payload) {
    return apiClient.post("/addbook", payload);
  },
  updateStatus(id, status) {
    return apiClient.patch(`/books/${id}/status`, { status });
  },
  uploadImage(formData) {
    return apiClient.post("/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
  },
};
