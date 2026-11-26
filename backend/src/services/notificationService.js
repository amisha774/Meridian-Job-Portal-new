import { emitUserNotification } from "../config/socket.js";
import { Notification } from "../models/Notification.js";
async function createAndEmitNotification(input) {
  const userIdStr = input.userId.toString();
  const notification = await Notification.create({
    user: input.userId,
    title: input.title,
    message: input.message,
    type: input.type,
    link: input.link || ""
  });
  emitUserNotification(userIdStr, notification.toObject());
  return notification;
}
export {
  createAndEmitNotification
};
