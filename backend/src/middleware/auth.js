import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
function generateToken(user) {
  const options = {
    expiresIn: env.jwtExpiresIn
  };
  return jwt.sign({ id: user._id.toString(), role: user.role }, env.jwtSecret, options);
}
function extractToken(req) {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const match = cookieHeader.split(";").map((c) => c.trim()).find((c) => c.startsWith("token="));
    if (match) {
      return decodeURIComponent(match.slice("token=".length));
    }
  }
  return null;
}
async function protect(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      res.status(401).json({ success: false, message: "Authentication required. Please sign in." });
      return;
    }
    const decoded = jwt.verify(token, env.jwtSecret);
    const user = await User.findById(decoded.id);
    if (!user) {
      res.status(401).json({ success: false, message: "User account no longer exists." });
      return;
    }
    if (!user.isActive) {
      res.status(403).json({
        success: false,
        message: "Your account has been deactivated. Contact platform support."
      });
      return;
    }
    req.user = user;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Invalid or expired session token." });
  }
}
async function optionalAuth(req, _res, next) {
  try {
    const token = extractToken(req);
    if (token) {
      const decoded = jwt.verify(token, env.jwtSecret);
      const user = await User.findById(decoded.id);
      if (user && user.isActive) {
        req.user = user;
      }
    }
  } catch {
  }
  next();
}
function authorize(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      res.status(401).json({ success: false, message: "Authentication required." });
      return;
    }
    if (!roles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(" or ")}.`
      });
      return;
    }
    next();
  };
}
export {
  authorize,
  generateToken,
  optionalAuth,
  protect
};
