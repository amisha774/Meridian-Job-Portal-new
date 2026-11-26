import { Job } from "../models/Job.js";
import { SavedJob } from "../models/SavedJob.js";
async function getSavedJobs(req, res, next) {
  try {
    const saved = await SavedJob.find({ user: req.user._id }).populate({
      path: "job",
      populate: { path: "company", select: "name logo location industry isVerified" }
    }).sort({ savedAt: -1 }).lean();
    const valid = saved.filter((item) => Boolean(item.job));
    res.json({ success: true, savedJobs: valid });
  } catch (err) {
    next(err);
  }
}
async function toggleSaveJob(req, res, next) {
  try {
    const { jobId } = req.params;
    const job = await Job.findById(jobId);
    if (!job) {
      res.status(404).json({ success: false, message: "Job listing not found." });
      return;
    }
    const existing = await SavedJob.findOne({ user: req.user._id, job: jobId });
    if (existing) {
      await existing.deleteOne();
      res.json({ success: true, saved: false, message: "Job removed from saved list." });
      return;
    }
    await SavedJob.create({ user: req.user._id, job: jobId });
    res.status(201).json({ success: true, saved: true, message: "Job saved to bookmarks." });
  } catch (err) {
    next(err);
  }
}
async function removeSavedJob(req, res, next) {
  try {
    await SavedJob.findOneAndDelete({ user: req.user._id, job: req.params.jobId });
    res.json({ success: true, saved: false, message: "Bookmark removed." });
  } catch (err) {
    next(err);
  }
}
export {
  getSavedJobs,
  removeSavedJob,
  toggleSaveJob
};
