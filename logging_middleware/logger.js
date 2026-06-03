const LOG_KEY = "notification_logs";

function log(action, meta = {}) {
  const entry = {
    timestamp: new Date().toISOString(),
    action,
    ...meta,
  };

  console.log(`[${entry.timestamp}] ${action}`, meta);

  try {
    const prev = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
    prev.push(entry);
    // keep last 100 only
    if (prev.length > 100) prev.shift();
    localStorage.setItem(LOG_KEY, JSON.stringify(prev));
  } catch (e) {
    // silently fail if localStorage not available
  }

  return entry;
}

function getLogs() {
  try {
    return JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
  } catch {
    return [];
  }
}

function clearLogs() {
  localStorage.removeItem(LOG_KEY);
}

export { log, getLogs, clearLogs };
