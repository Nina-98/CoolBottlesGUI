import { Box, Button, Grid, Paper, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useState } from "react";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); //this is to prevent page reload on form submit
    console.log({ email, password });

    try {
      const response = await axios.post("https://localhost:7002/auth/login", {
        email,
        password,
      });
      const token = response.data.token;
      console.log("JWT Token:", token);

      //stroring token in local storage
      localStorage.setItem("token", token);

      window.location.href = "/dashboard"; //redirecting to dashboard page
      console.log(response.data);
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        setError(err.response.data || "Invalid credentials");
      } else {
        setError("Something went wrong. Please try again.");
      }
    }
  };
  return (
    <Grid>
      <Paper elevation={5} sx={{ borderRadius: 4 }}>
        <Grid
          container
          //spacing={1}
          columns={16}
          //sx={{ height: "100%", width: "100%" }}
        >
          <Grid size={8}>
            <Box
              sx={{
                height: "100%",
                width: "100%",
                backgroundImage: "url('/loginImage.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                borderRadius: "15px 0px 0px 15px",
              }}
            />
          </Grid>
          <Grid
            size={8}
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              py: 10,
              px: 6,
            }}
          >
            <Typography variant="h1">Log in</Typography>
            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                required
                size="small"
                margin="normal"
              />
              <TextField
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                fullWidth
                required
                size="small"
                margin="normal"
              />
              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{ mt: 2 }}
              >
                Login
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Grid>
  );
};

export default LoginPage;
