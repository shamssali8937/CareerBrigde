import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, CircularProgress, Button } from "@mui/material";

function GoogleSuccess() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("Signing you in...");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");
    const role = params.get("role"); // optional if role comes from backend

    if (!token) {
      setMessage("Failed to sign in. Redirecting to login...");
      setTimeout(() => navigate("/signin"), 3000);
      return;
    }

    // Save token
    localStorage.setItem("token", token);

    // Optional: fetch user details from backend
    // For now, we will assume backend sends role in token payload
    const decodedRole = localStorage.getItem("role"); // fallback
    let redirectPath = "/Homepage"; // default for jobseeker

    try {
      const payload = JSON.parse(atob(token.split(".")[1])); // decode JWT payload
      redirectPath = payload.role === "jobprovider" ? "/providerpage" : "/Homepage";
      localStorage.setItem("role", payload.role);
    } catch {
      redirectPath = "/Homepage";
    }

    // Animate progress bar
    const timer = setInterval(() => {
      setProgress((oldProgress) => {
        if (oldProgress >= 100) {
          clearInterval(timer);
          navigate(redirectPath);
          return 100;
        }
        return oldProgress + 2;
      });
    }, 30);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #956fe2, #6fa2f2)",
        color: "#fff",
        px: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
        Google Sign-In Successful!
      </Typography>
      <Typography variant="body1" sx={{ mb: 4 }}>
        {message}
      </Typography>
      <CircularProgress
        variant="determinate"
        value={progress}
        size={80}
        thickness={5}
        sx={{ color: "#fff", mb: 3 }}
      />
      <Typography variant="body2">
        Redirecting you to your dashboard...
      </Typography>
      <Button
        variant="outlined"
        sx={{ mt: 4, color: "#fff", borderColor: "#fff" }}
        onClick={() => navigate("/Homepage")}
      >
        Go to Homepage now
      </Button>
    </Box>
  );
}

export default GoogleSuccess;
