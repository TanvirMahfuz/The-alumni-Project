import { sendRecruitmentError } from "./errors.js";
import { getAllJobPostings } from "../../services/recruitmentServices.js";

// @desc    Get all job postings
// @route   GET /api/recruitment
// @access  Private
export const getJobPostings = async (req, res) => {
  try {
    const jobPostings = await getAllJobPostings(req.user?._id);

    res.status(200).json({
      success: true,
      count: jobPostings.length,
      data: jobPostings,
    });
  } catch (error) {
    console.error("Error getting all job postings:", error);
    return sendRecruitmentError(res, error);
  }
};
