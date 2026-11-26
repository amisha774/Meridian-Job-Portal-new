import nodemailer from "nodemailer";
import { env } from "../config/env.js";
let transporter = null;
function getTransporter() {
  if (transporter) return transporter;
  if (!env.smtp.host || !env.smtp.user || !env.smtp.pass) {
    return null;
  }
  transporter = nodemailer.createTransport({
    host: env.smtp.host,
    port: env.smtp.port,
    secure: env.smtp.port === 465,
    auth: {
      user: env.smtp.user,
      pass: env.smtp.pass
    }
  });
  return transporter;
}
async function sendEmail(payload) {
  try {
    const client = getTransporter();
    if (!client) {
      console.log(`[Email Preview] To: ${payload.to} | Subject: ${payload.subject}`);
      return;
    }
    await client.sendMail({
      from: env.smtp.from,
      to: payload.to,
      subject: payload.subject,
      html: payload.html,
      text: payload.text
    });
  } catch (err) {
    console.warn("[Email] Delivery skipped:", err.message);
  }
}
export {
  sendEmail
};
