/**
 * Logging Middleware (browser)
 * Mirrors logging_middleware/index.js for use inside the React app.
 *
 * Logged actions:
 *  API_FETCH          - notifications fetched from API
 *  FILTER_APPLY       - type filter changed
 *  PAGE_CHANGE        - pagination page changed
 *  NOTIFICATION_OPEN  - a notification card was clicked/viewed
 *  AUTH               - access token obtained
 *  REGISTER           - candidate registered
 *  ERROR              - any failure
 */

const LOG_KEY = "notification_logs";
const MAX_LOGS = 200;

function log(action, meta = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    action,
    ...meta,
  };

  console.log(`[LOG] [${entry.timestamp}] ${action}`, meta);

  try {
    const existing = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    existing.push(entry);
    localStorage.setItem(
      LOG_KEY,
      JSON.stringify(existing.slice(-MAX_LOGS))
    );
  } catch (e) {
    console.warn("[LOG] localStorage write failed:", e.message);
  }

  return entry;
}

const logger = {
  apiFetch: (params) => log("API_FETCH", params),
  filterApply: (filterType) => log("FILTER_APPLY", { filterType }),
  pageChange: (page) => log("PAGE_CHANGE", { page }),
  notificationOpen: (id, type) => log("NOTIFICATION_OPEN", { id, type }),
  auth: (clientID) => log("AUTH", { clientID }),
  register: (email) => log("REGISTER", { email }),
  error: (action, message) => log("ERROR", { action, message }),
  getLogs: () => {
    try {
      return JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    } catch {
      return [];
    }
  },
  clearLogs: () => localStorage.removeItem(LOG_KEY),
};

export default logger;
