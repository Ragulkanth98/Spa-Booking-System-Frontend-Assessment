const MAX_LOGS = 200;

export const logEvent = (type, payload = {}, level = "info") => {
  const entry = {
    type,
    payload,
    level,
    timestamp: new Date().toISOString(),
  };

  const existingLogs = JSON.parse(localStorage.getItem("app_logs") || "[]");
  const nextLogs = [entry, ...existingLogs].slice(0, MAX_LOGS);

  localStorage.setItem("app_logs", JSON.stringify(nextLogs));

  const method =
    level === "error" ? console.error : level === "warn" ? console.warn : console.log;

  method("[APP_LOG]", entry);
};

export const getLogs = () => {
  return JSON.parse(localStorage.getItem("app_logs") || "[]");
};

export const clearLogs = () => {
  localStorage.removeItem("app_logs");
};