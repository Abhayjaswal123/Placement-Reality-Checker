import { Router } from "express";
import {
  createReview,
  getCompanyReviews,
  getMyReviews,
  getAllReviewsAdmin,
  getApprovedReviewsAdmin,
  approveReview,
  rejectReview,
  deleteReview,
} from "../controllers/review.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { adminOnly } from "../middlewares/admin.middleware.js";
import { verifiedStudentOnly } from "../middlewares/verifiedStudent.middleware.js";

const router = Router();

router.post("/", protect, verifiedStudentOnly, createReview);
router.get("/company/:companyId", protect, getCompanyReviews);
router.get("/my-reviews", protect, getMyReviews);

router.get("/admin/all", protect, adminOnly, getAllReviewsAdmin);
router.get("/admin/approved", protect, adminOnly, getApprovedReviewsAdmin);
router.patch("/admin/:id/approve", protect, adminOnly, approveReview);
router.patch("/admin/:id/reject", protect, adminOnly, rejectReview);
router.delete("/admin/:id", protect, adminOnly, deleteReview);

export default router;
