const express = require("express");
const router = express.Router();

const {
    applyJob,
    getApplicationsForJob,
    updateApplicationStatus,
    getMyApplications
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// Apply for job
router.post("/apply", protect, applyJob);

// Get logged-in applicant's applications
router.get("/my", protect, getMyApplications);

// Get applications for a job (recruiter)
router.get("/:jobId", protect, getApplicationsForJob);
// Recruiter view
router.get("/:jobId", protect, getApplicationsForJob);

// Update status
router.put("/:id", protect, updateApplicationStatus);

module.exports = router;