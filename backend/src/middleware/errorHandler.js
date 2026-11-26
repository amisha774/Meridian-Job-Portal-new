import multer from "multer";
class AppError extends Error {
  statusCode;
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
  }
}
function notFound(req, res) {
  res.status(404).json({
    success: false,
    message: `API endpoint not found: ${req.method} ${req.originalUrl}`
  });
}
function errorHandler(err, _req, res, _next) {
  if (err instanceof multer.MulterError) {
    const message2 = err.code === "LIMIT_FILE_SIZE" ? "Uploaded file exceeds the allowed size limit (max 5MB)." : err.message;
    res.status(400).json({ success: false, message: message2 });
    return;
  }
  if (err instanceof AppError) {
    res.status(err.statusCode).json({ success: false, message: err.message });
    return;
  }
  const anyErr = err;
  if (anyErr?.code === 11e3) {
    const duplicateField = anyErr.keyValue ? Object.keys(anyErr.keyValue).join(", ") : "record";
    res.status(409).json({
      success: false,
      message: `Duplicate entry detected for ${duplicateField}.`
    });
    return;
  }
  if (anyErr?.name === "ValidationError" && anyErr.errors) {
    const firstMsg = Object.values(anyErr.errors)[0]?.message || "Validation error";
    res.status(400).json({ success: false, message: firstMsg });
    return;
  }
  if (anyErr?.name === "CastError") {
    res.status(400).json({ success: false, message: "Invalid resource identifier format." });
    return;
  }
  const statusCode = anyErr?.statusCode || 500;
  const message = anyErr?.message || "Internal server error";
  if (statusCode >= 500) {
    console.error("[Error]", err);
  }
  res.status(statusCode).json({ success: false, message });
}
export {
  AppError,
  errorHandler,
  notFound
};
