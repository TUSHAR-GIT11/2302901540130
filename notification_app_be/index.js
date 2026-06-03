require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const BASE = "http://4.224.186.213/evaluation-service";

// proxy auth
app.post("/api/auth", async (req, res) => {
  try {
    const response = await axios.post(`${BASE}/auth`, req.body);
    res.json(response.data);
  } catch (err) {
    res.status(500).json(err.response?.data || { message: err.message });
  }
});

// proxy notifications
app.get("/api/notifications", async (req, res) => {
  try {
    const token = req.headers.authorization;
    const { page = 1, limit = 10, notification_type } = req.query;
    let url = `${BASE}/notifications?page=${page}&limit=${limit}`;
    if (notification_type) url += `&notification_type=${notification_type}`;

    const response = await axios.get(url, {
      headers: { Authorization: token },
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json(err.response?.data || { message: err.message });
  }
});

app.get("/health", (req, res) => res.json({ status: "ok" }));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
