import { useState } from "react";
import {
  Box, Button, TextField, Typography,
  Paper, Alert, CircularProgress
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { register, authenticate } from "../services/notificationService";

function Register() {
  const [step, setStep] = useState(1); // 1=register, 2=auth, 3=done
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [credentials, setCredentials] = useState(null);
  const [token, setToken] = useState("");
  const navigate = useNavigate();

  // Step 1: Register form
  const [form, setForm] = useState({
    name: "Tushar Gupta",
    email: "tushargupta10th@gmail.com",
    rollNo: "2302901540130",
    mobileNo: "8130537256",
    githubUsername: "TUSHAR-GIT11",
    accessCode: "sdWWgc",
  });

  async function handleRegister(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await register(form);
      setCredentials(data);
      setStep(2);
    } catch (err) {
      // If already registered, try to proceed to auth manually
      setError(err.message + " — If already registered, enter clientID & clientSecret below.");
      setStep(2);
    } finally {
      setLoading(false);
    }
  }

  const [authForm, setAuthForm] = useState({ clientID: "", clientSecret: "" });

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const cid = authForm.clientID || credentials?.clientID;
      const cs  = authForm.clientSecret || credentials?.clientSecret;
      const data = await authenticate(cid, cs);
      setToken(data.access_token || data.token || JSON.stringify(data));
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh" bgcolor="#f5f5f5">
      <Paper sx={{ p: 4, width: 440 }}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          {step === 1 ? "Step 1: Register" : step === 2 ? "Step 2: Authenticate" : "✅ Done!"}
        </Typography>

        {error && <Alert severity="warning" sx={{ mb: 2 }}>{error}</Alert>}

        {step === 1 && (
          <Box component="form" onSubmit={handleRegister} display="flex" flexDirection="column" gap={2}>
            {Object.keys(form).map((key) => (
              <TextField
                key={key}
                label={key}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                size="small"
                required
              />
            ))}
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : "Register"}
            </Button>
          </Box>
        )}

        {step === 2 && (
          <Box component="form" onSubmit={handleAuth} display="flex" flexDirection="column" gap={2}>
            {credentials && (
              <Alert severity="success">
                Got credentials! clientID: <b>{credentials.clientID}</b>
              </Alert>
            )}
            <TextField
              label="clientID"
              value={authForm.clientID || credentials?.clientID || ""}
              onChange={(e) => setAuthForm({ ...authForm, clientID: e.target.value })}
              size="small"
              required={!credentials?.clientID}
              helperText="Paste clientID from registration response"
            />
            <TextField
              label="clientSecret"
              value={authForm.clientSecret || credentials?.clientSecret || ""}
              onChange={(e) => setAuthForm({ ...authForm, clientSecret: e.target.value })}
              size="small"
              required={!credentials?.clientSecret}
              helperText="Paste clientSecret from registration response"
            />
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : "Get Token"}
            </Button>
          </Box>
        )}

        {step === 3 && (
          <Box display="flex" flexDirection="column" gap={2}>
            <Alert severity="success">Token saved to localStorage!</Alert>
            <Typography variant="caption" sx={{ wordBreak: "break-all", bgcolor: "#f0f0f0", p: 1, borderRadius: 1 }}>
              {token}
            </Typography>
            <Button variant="contained" onClick={() => navigate("/")}>
              Go to Notifications →
            </Button>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Register;
