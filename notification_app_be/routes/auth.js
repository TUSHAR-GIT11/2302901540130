const express = require("express");
const axios = require("axios");
const router = express.Router();

const BASE_URL = "http://4.224.186.213/evaluation-service";

// Phase 1: Register candidate
// POST /api/register
// Body: { name, email }
router.post("/register", async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json({ error: "name and email are required" });
    }

    const response = await axios.post(`${BASE_URL}/register`, { name, email });
    // Returns: { clientID, clientSecret }
    return res.json(response.data);
  } catch (err) {
    const msg = err.response?.data || err.message;
    return res.status(500).json({ error: msg });
  }
});

// Phase 2: Authenticate and get access_token
// POST /api/auth
// Body: { clientID, clientSecret }
router.post("/auth", async (req, res) => {
  try {
    const { clientID, clientSecret } = req.body;
    if (!clientID || !clientSecret) {
      return res
        .status(400)
        .json({ error: "clientID and clientSecret are required" });
    }

    const response = await axios.post(`${BASE_URL}/auth`, {
      clientID,
      clientSecret,
    });
    // Returns: { access_token }
    return res.json(response.data);
  } catch (err) {
    const msg = err.response?.data || err.message;
    return res.status(500).json({ error: msg });
  }
});

module.exports = router;
