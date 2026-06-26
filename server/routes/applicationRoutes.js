const express = require("express");
const router = express.Router();

const {
    applyJob,
    getApplicationsForJob,
    updateApplicationStatus
} = require("../controllers/applicationController");

const { protect } = require("../middleware/authMiddleware");

// Apply for job
router.post("/apply", protect, applyJob);

// Get applications for a job (recruiter)
router.get("/:jobId", protect, getApplicationsForJob);

// Update status
router.put("/:id", protect, updateApplicationStatus);

module.exports = router;