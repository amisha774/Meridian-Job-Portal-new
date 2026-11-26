import { validationResult } from "express-validator";
function handleValidationErrors(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const formatted = errors.array().map((err) => ({
      field: "path" in err ? err.path : "field",
      message: err.msg
    }));
    res.status(400).json({
      success: false,
      message: formatted[0]?.message || "Validation failed",
      errors: formatted
    });
    return;
  }
  next();
}
export {
  handleValidationErrors
};
