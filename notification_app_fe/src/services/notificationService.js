import logger from "../middleware/logger";

// using our own backend as proxy to avoid CORS issues
const PROXY = "http://localhost:4000/api";

const CREDS = {
  name: "Tushar Gupta",
  email: "tushargupta10th+v3@gmail.com",
  rollNo: "23029015401303",
  accessCode: "sdWWgc",
  clientID: "2d9e734e-e71d-41f6-b9e1-f1f69fa86f40",
  clientSecret: "amucvqDzWsmVTHeZ",
};

let authToken = localStorage.getItem("access_token") || null;

async function getToken() {
  try {
    const res = await fetch(`${PROXY}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(CREDS),
    });
    const data = await res.json();
    if (data.access_token) {
      authToken = data.access_token;
      localStorage.setItem("access_token", authToken);
      logger.auth(CREDS.clientID);
    }
  } catch (e) {
    console.error("getToken failed", e.message);
  }
}

// get fresh token on load
getToken();

export async function getNotifications(page = 1, limit = 10, type = "") {
  logger.apiFetch({ page, limit, type });

  if (!authToken) await getToken();

  let url = `${PROXY}/notifications?page=${page}&limit=${limit}`;
  if (type) url += `&notification_type=${type}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${authToken}` },
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Failed to fetch");
  return data;
}

export async function register(payload) {
  logger.register(payload.email);
  const res = await fetch("http://4.224.186.213/evaluation-service/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Registration failed");
  return data;
}

export async function authenticate(clientID, clientSecret) {
  const res = await fetch(`${PROXY}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...CREDS, clientID, clientSecret }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Auth failed");
  authToken = data.access_token;
  localStorage.setItem("access_token", authToken);
  logger.auth(clientID);
  return data;
}
