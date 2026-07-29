import api from "./api.axios";

export const uploadPlacementProof = async (formData) => {
  const res = await api.post("/api/verification/upload-proof", formData, {
    transformRequest: [(data, headers) => {
      if (data instanceof FormData) {
        delete headers["Content-Type"];
      }
      return data;
    }],
  });
  return res.data;
};

export const getMyVerificationStatus = async () => {
  const res = await api.get("/api/verification/status");
  return res.data;
};

export const getAllVerificationRequests = async () => {
  const res = await api.get("/api/verification/admin/all");
  return res.data;
};

export const approveVerification = async (id) => {
  const res = await api.patch(`/api/verification/admin/${id}/approve`);
  return res.data;
};

export const rejectVerification = async (id, data) => {
  const res = await api.patch(`/api/verification/admin/${id}/reject`, data);
  return res.data;
};
