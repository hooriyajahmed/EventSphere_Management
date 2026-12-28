const Notification = require("../models/Notification");

const createNotification = async ({ user, title, message, type = "general", session = null }) => {
  return Notification.create({ user, title, message, type, session });
};

module.exports = createNotification;