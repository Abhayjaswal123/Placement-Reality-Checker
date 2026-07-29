import api from "./api.axios";

export const createCompany = async (formData) => {
  const res = await api.post("/api/companies", formData, {
    transformRequest: [(data, headers) => {
      if (data instanceof FormData) {
        delete headers["Content-Type"];
      }
      return data;
    }],
  });
  return res.data;
};

export const getAllCompanies = async (search = "") => {
  const res = await api.get("/api/companies", {
    params: search ? { search } : {},
  });
  return res.data;
};

export const getSingleCompany = async (id) => {
  const res = await api.get(`/api/companies/${id}`);
  return res.data;
};

export const updateCompany = async (id, formData) => {
  const res = await api.patch(`/api/companies/${id}`, formData, {
    transformRequest: [(data, headers) => {
      if (data instanceof FormData) {
        delete headers["Content-Type"];
      }
      return data;
    }],
  });
  return res.data;
};

export const deleteCompany = async (id) => {
  const res = await api.delete(`/api/companies/${id}`);
  return res.data;
};
