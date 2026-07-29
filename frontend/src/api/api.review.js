import api from "./api.axios";

export const createReview = async (data) => {
  const res = await api.post("/api/reviews", data);
  return res.data;
};

export const getCompanyReviews = async (companyId) => {
  const res = await api.get(`/api/reviews/company/${companyId}`);
  return res.data;
};

export const getMyReviews = async () => {
  const res = await api.get("/api/reviews/my-reviews");
  return res.data;
};

export const getAllReviewsAdmin = async () => {
  const res = await api.get("/api/reviews/admin/all");
  return res.data;
};

export const getApprovedReviewsAdmin = async () => {
  const res = await api.get("/api/reviews/admin/approved");
  return res.data;
};

export const approveReview = async (id) => {
  const res = await api.patch(`/api/reviews/admin/${id}/approve`);
  return res.data;
};

export const rejectReview = async (id) => {
  const res = await api.patch(`/api/reviews/admin/${id}/reject`);
  return res.data;
};

export const deleteReview = async (id) => {
  const res = await api.delete(`/api/reviews/admin/${id}`);
  return res.data;
};
