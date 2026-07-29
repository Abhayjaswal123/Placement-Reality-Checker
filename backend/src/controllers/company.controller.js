import Company from "../models/company.model.js";

import Review from "../models/review.model.js";

import asyncHandler from "../utils/asyncHandler.js";

import {

  uploadToCloudinary,

  deleteFromCloudinary,

} from "../utils/cloudinaryStorage.util.js";



const pickCompanyFields = (body) => ({
  name: body.name?.trim(),
  industry: body.industry?.trim() || "",
  location: body.location?.trim() || "",
  website: body.website?.trim() || "",
  description: body.description?.trim() || "",
});

export const createCompany = asyncHandler(async (req, res) => {

  const fields = pickCompanyFields(req.body);
  if (!fields.name) {
    return res.status(400).json({
      success: false,
      message: "Company name is required",
      data: null,
    });
  }

  const payload = { ...fields, isListed: true };

  if (req.file) {
    const uploaded = await uploadToCloudinary(req.file, "company-logos");
    payload.logoUrl = uploaded.url;
    payload.logoPublicId = uploaded.publicId;
  }

  const company = await Company.create(payload);
  res.status(201).json({
    success: true,
    message: "Company created",
    data: company,
  });

});

export const getAllCompanies = asyncHandler(async (req, res) => {

  const { search } = req.query;
  const approvedCompanyIds = await Review.distinct("companyId", {
    status: "approved",
  });

  if (approvedCompanyIds.length === 0) {
    return res.status(200).json({
      success: true,
      message: "Companies fetched",
      data: [],
    });

  }

  const filter = { _id: { $in: approvedCompanyIds } };
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

  const companies = await Company.find(filter).sort({ name: 1 }).lean();

  const counts = await Review.aggregate([
    {
      $match: {
        status: "approved",
        companyId: { $in: approvedCompanyIds },
      },
    },
    { $group: { _id: "$companyId", reviewCount: { $sum: 1 } } },
  ]);

  const countMap = Object.fromEntries(
    counts.map((c) => [c._id.toString(), c.reviewCount])
  );

  const data = companies.map((company) => ({
    ...company,
    reviewCount: countMap[company._id.toString()] || 0,
  }));

  res.status(200).json({
    success: true,
    message: "Companies fetched",
    data,
  });
});

export const getCompanyById = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);

  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found",
      data: null,
    });
  }

  const hasApprovedReview = await Review.exists({
    companyId: company._id,
    status: "approved",
  });

  if (!hasApprovedReview && req.user?.accountType !== "admin") {
    return res.status(404).json({
      success: false,
      message: "Company not found",
      data: null,
    });
  }

  res.status(200).json({
    success: true,
    message: "Company fetched",
    data: company,
  });
});

export const updateCompany = asyncHandler(async (req, res) => {

  const company = await Company.findById(req.params.id);

  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found",
      data: null,
    });
  }

  const fields = pickCompanyFields(req.body);
  if (fields.name) company.name = fields.name;
  company.industry = fields.industry;
  company.location = fields.location;
  company.website = fields.website;
  company.description = fields.description;

  if (req.file) {
    if (company.logoPublicId) {
      await deleteFromCloudinary(company.logoPublicId);
    }
    const uploaded = await uploadToCloudinary(req.file, "company-logos");
    company.logoUrl = uploaded.url;
    company.logoPublicId = uploaded.publicId;
  }

  await company.save();

  res.status(200).json({
    success: true,
    message: "Company updated",
    data: company,
  });
});

export const deleteCompany = asyncHandler(async (req, res) => {
  const company = await Company.findById(req.params.id);

  if (!company) {
    return res.status(404).json({
      success: false,
      message: "Company not found",
      data: null,
    });
  }

  if (company.logoPublicId) {
    await deleteFromCloudinary(company.logoPublicId);
  }
  await company.deleteOne();

  res.status(200).json({
    success: true,
    message: "Company deleted",
    data: null,
  });
});

