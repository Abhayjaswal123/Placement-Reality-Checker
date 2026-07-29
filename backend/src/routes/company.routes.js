import { Router } from "express";
import {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} from "../controllers/company.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/admin.middleware.js";
import { uploadCompanyLogo } from "../middlewares/upload.middleware.js";

const router = Router();

router.get("/", protect, getAllCompanies);
router.get("/:id", protect, getCompanyById);

router.post("/", protect, adminOnly, uploadCompanyLogo, createCompany);
router.patch("/:id", protect, adminOnly, uploadCompanyLogo, updateCompany);
router.delete("/:id", protect, adminOnly, deleteCompany);

export default router;
