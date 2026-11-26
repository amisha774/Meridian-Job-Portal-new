import { Company } from "../models/Company.js";
import { Job } from "../models/Job.js";
import { uploadFileBuffer } from "../services/uploadService.js";
async function createCompany(req, res, next) {
  try {
    const { name, description, website, location, industry, size, foundedYear } = req.body;
    let logoUrl = "";
    if (req.file) {
      const uploaded = await uploadFileBuffer(req.file, "logos");
      logoUrl = uploaded.url;
    }
    const company = await Company.create({
      name,
      description,
      logo: logoUrl,
      website: website || "",
      location,
      industry,
      size: size || "50-200 employees",
      foundedYear: foundedYear ? Number(foundedYear) : void 0,
      recruiter: req.user._id,
      isVerified: true
    });
    res.status(201).json({
      success: true,
      message: "Company profile created successfully.",
      company
    });
  } catch (err) {
    next(err);
  }
}
async function getCompanies(req, res, next) {
  try {
    const filter = {};
    if (req.query.q && String(req.query.q).trim()) {
      const regex = new RegExp(
        String(req.query.q).trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        "i"
      );
      filter.$or = [{ name: regex }, { industry: regex }, { location: regex }, { description: regex }];
    }
    if (req.query.industry && req.query.industry !== "all") {
      filter.industry = String(req.query.industry);
    }
    const companies = await Company.find(filter).sort({ createdAt: -1 }).lean();
    const jobCounts = await Job.aggregate([
      { $match: { status: "active" } },
      { $group: { _id: "$company", openJobs: { $sum: 1 } } }
    ]);
    const countMap = new Map(jobCounts.map((item) => [item._id.toString(), item.openJobs]));
    const enriched = companies.map((company) => ({
      ...company,
      openJobsCount: countMap.get(company._id.toString()) || 0
    }));
    res.json({ success: true, companies: enriched });
  } catch (err) {
    next(err);
  }
}
async function getMyCompanies(req, res, next) {
  try {
    const companies = await Company.find({ recruiter: req.user._id }).sort({ createdAt: -1 }).lean();
    res.json({ success: true, companies });
  } catch (err) {
    next(err);
  }
}
async function getCompanyById(req, res, next) {
  try {
    const company = await Company.findById(req.params.id).lean();
    if (!company) {
      res.status(404).json({ success: false, message: "Company not found." });
      return;
    }
    const openJobs = await Job.find({ company: company._id, status: "active" }).populate("company", "name logo location industry").sort({ createdAt: -1 }).lean();
    res.json({
      success: true,
      company: { ...company, openJobsCount: openJobs.length },
      jobs: openJobs
    });
  } catch (err) {
    next(err);
  }
}
async function updateCompany(req, res, next) {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      res.status(404).json({ success: false, message: "Company not found." });
      return;
    }
    if (req.user.role !== "admin" && company.recruiter.toString() !== req.user._id.toString()) {
      res.status(403).json({ success: false, message: "Not authorized to update this company." });
      return;
    }
    const { name, description, website, location, industry, size, foundedYear } = req.body;
    if (name !== void 0) company.name = name;
    if (description !== void 0) company.description = description;
    if (website !== void 0) company.website = website;
    if (location !== void 0) company.location = location;
    if (industry !== void 0) company.industry = industry;
    if (size !== void 0) company.size = size;
    if (foundedYear !== void 0) company.foundedYear = Number(foundedYear) || void 0;
    if (req.file) {
      const uploaded = await uploadFileBuffer(req.file, "logos");
      company.logo = uploaded.url;
    }
    await company.save();
    res.json({
      success: true,
      message: "Company profile updated successfully.",
      company
    });
  } catch (err) {
    next(err);
  }
}
async function deleteCompany(req, res, next) {
  try {
    const company = await Company.findById(req.params.id);
    if (!company) {
      res.status(404).json({ success: false, message: "Company not found." });
      return;
    }
    if (req.user.role !== "admin" && company.recruiter.toString() !== req.user._id.toString()) {
      res.status(403).json({ success: false, message: "Not authorized to delete this company." });
      return;
    }
    await Job.deleteMany({ company: company._id });
    await company.deleteOne();
    res.json({ success: true, message: "Company and its job postings removed." });
  } catch (err) {
    next(err);
  }
}
export {
  createCompany,
  deleteCompany,
  getCompanies,
  getCompanyById,
  getMyCompanies,
  updateCompany
};
