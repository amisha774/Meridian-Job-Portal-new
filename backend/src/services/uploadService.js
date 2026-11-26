import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { cloudinary, hasCloudinaryConfig } from "../config/cloudinary.js";
const UPLOADS_ROOT = path.resolve(process.cwd(), "uploads");
async function uploadFileBuffer(file, folder) {
  if (hasCloudinaryConfig) {
    const resourceType = folder === "resumes" ? "raw" : "image";
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: `meridian/${folder}`,
          resource_type: resourceType,
          public_id: `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`
        },
        (err, res) => {
          if (err || !res) {
            reject(err || new Error("Cloudinary upload failed"));
            return;
          }
          resolve(res);
        }
      );
      stream.end(file.buffer);
    });
    return {
      url: result.secure_url,
      originalName: file.originalname,
      size: file.size
    };
  }
  const targetDir = path.join(UPLOADS_ROOT, folder);
  await fs.mkdir(targetDir, { recursive: true });
  const ext = path.extname(file.originalname).toLowerCase() || (folder === "resumes" ? ".pdf" : ".png");
  const safeName = `${Date.now()}-${crypto.randomBytes(8).toString("hex")}${ext}`;
  const fullPath = path.join(targetDir, safeName);
  await fs.writeFile(fullPath, file.buffer);
  return {
    url: `/uploads/${folder}/${safeName}`,
    originalName: file.originalname,
    size: file.size
  };
}
export {
  uploadFileBuffer
};
