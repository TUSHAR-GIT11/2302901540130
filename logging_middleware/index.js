// Main logger module - tracks all notification system actions
import { log, getLogs, clearLogs } from "./logger.js";

const logger = {
  apiFetch: (params) => log("API_FETCH", params),
  filterApply: (type) => log("FILTER_APPLY", { type }),
  pageChange: (pg) => log("PAGE_CHANGE", { page: pg }),
  notificationOpen: (id, type) => log("NOTIFICATION_OPEN", { id, type }),
  auth: (clientID) => log("AUTH", { clientID }),
  register: (email) => log("REGISTER", { email }),
  error: (action, msg) => log("ERROR", { action, message: msg }),
  getLogs,
  clearLogs,
};

export default logger;
