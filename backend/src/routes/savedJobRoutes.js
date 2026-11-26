import { Router } from "express";
import {
  getSavedJobs,
  removeSavedJob,
  toggleSaveJob
} from "../controllers/savedJobController.js";
import { authorize, protect } from "../middleware/auth.js";
const router = Router();
router.use(protect, authorize("jobseeker"));
router.get("/", getSavedJobs);
router.post("/:jobId", toggleSaveJob);
router.delete("/:jobId", removeSavedJob);
var stdin_default = router;
export {
  stdin_default as default
};
