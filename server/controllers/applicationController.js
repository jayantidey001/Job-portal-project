const Application = require("../models/Application");

const applyJob = async (req, res) => {
    try {
        const { jobId, resume, message } = req.body;

        const application = await Application.create({
            job: jobId,
            applicant: req.user.id,
            resume,
            message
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

const getApplicationsForJob = async (req, res) => {
    try {
        const applications = await Application.find({ job: req.params.jobId })
            .populate("applicant", "name email")
            .populate("job", "title");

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

module.exports = {
    applyJob,
    getApplicationsForJob,
    updateApplicationStatus
};