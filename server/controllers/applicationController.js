const Application = require("../models/Application");

// APPLY JOB
const applyJob = async (req, res) => {
    try {
        const { jobId, resume, message } = req.body;

        // 🚨 BLOCK RECRUITER
        if (req.user.role === "recruiter") {
            return res.status(403).json({
                success: false,
                message: "Recruiters cannot apply for jobs."
            });
        }

        const existingApplication = await Application.findOne({
            job: jobId,
            applicant: req.user.id
        });

        if (existingApplication) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job."
            });
        }

        const application = await Application.create({
            job: jobId,
            applicant: req.user.id,
            resume,
            message,
            status: "Pending"
        });

        res.status(201).json({
            success: true,
            application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// GET APPLICATIONS FOR JOB (RECRUITER)
const getApplicationsForJob = async (req, res) => {
    try {
        const applications = await Application.find({ job: req.params.jobId })
            .populate("applicant", "name email")
            .populate("job", "title company");

        res.status(200).json({
            success: true,
            count: applications.length,
            applications
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// UPDATE STATUS
const updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                success: false,
                message: "Application not found"
            });
        }

        application.status = status;
        await application.save();

        res.status(200).json({
            success: true,
            application
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// MY APPLICATIONS (FIXED SAFETY)
const getMyApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user.id
        }).populate("job");

        res.status(200).json({
            success: true,
            applications: applications || []
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    applyJob,
    getApplicationsForJob,
    updateApplicationStatus,
    getMyApplications
};