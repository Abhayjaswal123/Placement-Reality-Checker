import Company from "../models/company.model.js";

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const findOrCreateCompanyByName = async (name) => {
  const trimmed = name?.trim();

  if (!trimmed) {
    const error = new Error("Company name is required");
    error.statusCode = 400;
    throw error;
  }

  let company = await Company.findOne({
    name: { $regex: new RegExp(`^${escapeRegex(trimmed)}$`, "i") },
  });

  if (!company) {
    company = await Company.create({ name: trimmed, isListed: false });
  }

  return company;
};
