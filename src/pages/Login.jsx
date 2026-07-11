import { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Checkbox,
  FormControlLabel,
  Alert,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LoginIcon from "@mui/icons-material/Login";

import { useNavigate } from "react-router-dom";
import logo from "../assets/Floral_Fantasy_World.png";

function Login() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = () => {
    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter Username and Password.");
      return;
    }

    // Default Login
    if (username === "admin" && password === "admin123") {
      if (remember) {
        localStorage.setItem("login", "true");
      }

      navigate("/");
      return;
    }

    setError("Invalid Username or Password.");
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#FFF8FB",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          width: 420,
          borderRadius: 4,
          p: 4,
        }}
      >
        <Box
          display="flex"
          justifyContent="center"
          mb={2}
        >
          <img
            src={logo}
            alt="Floral Fancy World"
            style={{
              width: 180,
            }}
          />
        </Box>

        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          color="#E91E63"
        >
          Floral POS
        </Typography>

        <Typography
          align="center"
          color="text.secondary"
          mb={3}
        >
          Floral Fancy World
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <TextField
          fullWidth
          label="Username"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <PersonIcon />
              </InputAdornment>
            ),
          }}
        />

        <TextField
          fullWidth
          label="Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          margin="normal"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <LockIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                >
                  {showPassword ? (
                    <VisibilityOff />
                  ) : (
                    <Visibility />
                  )}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <FormControlLabel
          control={
            <Checkbox
              checked={remember}
              onChange={(e) =>
                setRemember(e.target.checked)
              }
            />
          }
          label="Remember Me"
          sx={{ mt: 1 }}
        />

        <Button
          fullWidth
          variant="contained"
          size="large"
          startIcon={<LoginIcon />}
          onClick={handleLogin}
          sx={{
            mt: 3,
            py: 1.5,
            bgcolor: "#E91E63",
            fontWeight: "bold",
            "&:hover": {
              bgcolor: "#C2185B",
            },
          }}
        >
          LOGIN
        </Button>

        <Typography
          align="center"
          color="text.secondary"
          mt={3}
        >
          Default Login
        </Typography>

        <Typography
          align="center"
          fontWeight="bold"
        >
          Username : admin
        </Typography>

        <Typography
          align="center"
          fontWeight="bold"
        >
          Password : admin123
        </Typography>
      </Paper>
    </Box>
  );
}

export default Login;