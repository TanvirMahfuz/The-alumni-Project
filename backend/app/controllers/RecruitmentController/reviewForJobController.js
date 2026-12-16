import { sendRecruitmentError } from "./errors.js";
import { addResumeToApplication } from "../../services/recruitmentServices.js";

// @desc    Apply for a job
// @route   POST /api/recruitment/:id/apply
// @access  Private/Applicant
export const reviewForJobController = async (req, res) => {
  try {
    // POST /:id/apply uses the URL param; POST /review sends { id } in the body
    const jobId = req.params.id || req.body.id;
    // A short note to the person who shared the job goes with every CV
    const message = typeof req.body.message === "string" ? req.body.message.trim() : "";
    if (!message) {
      return res.status(400).json({ success: false, message: "Write a short message to go with your CV" });
    }
    if (message.length > 1000) {
      return res.status(400).json({ success: false, message: "Keep the message under 1000 characters" });
    }
    const result = await addResumeToApplication(jobId, req.user._id, message);
    if (!result.success) {
      return res
        .status(result.status)
        .json({ success: false, message: result.message });
    }
    return res.status(201).json({
      success: true,
      message: result.message,
    });
  } catch (error) {
    console.error("Error applying for job:", error);
    return sendRecruitmentError(res, error);
  }
};
