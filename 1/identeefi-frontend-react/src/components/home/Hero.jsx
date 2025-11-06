import { Box, styled, Typography } from "@mui/material";
import { Container } from "@mui/system";
import React from "react";
import Navbar from "./Navbar";
import heroImg from "../../img/hero_illustration.png";
import CustomButton from "./CustomButton";
import { Link } from "react-router-dom";

// Default target for Project 2. Change this value to the running URL of project 2
// For Vite dev server the default is usually http://localhost:5173
const PROJECT2_URL = process.env.REACT_APP_PROJECT2_URL || 'http://localhost:5173';

const Hero = () => {
  const CustomBox = styled(Box)(({ theme }) => ({
    display: "flex",
    justifyContent: "center",
    gap: theme.spacing(5),
    marginTop: theme.spacing(3),
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
    },
  }));

  const Title = styled(Typography)(({ theme }) => ({
    fontSize: "64px",
    color: "#000336",
    fontWeight: "bold",
    margin: theme.spacing(4, 0, 4, 0),
    [theme.breakpoints.down("sm")]: {
      fontSize: "40px",
    },
  }));

  return (
    <Box sx={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", minHeight: "95vh" }}>
      <Container>
        <Navbar />
        <CustomBox>
          <Box sx={{ flex: "1.25" }}>
            <img
              src={heroImg}
              alt="heroImg"
              style={{ maxWidth: "100%", marginBottom: "2rem" }}
            />
          </Box>
          <Box sx={{ flex: "2" }}>
            <Typography
              variant="body2"
              sx={{
                fontSize: "18px",
                color: "#fff",
                fontWeight: "500",
                mt: 1,
                mb: 4,
              }}
            >
              Welcome to Identeefi
            </Typography>
            <Title variant="h1" sx={{ color: "#fff" }}>
              Verify Your Products Instantly with Blockchain Security
            </Title>
            <Typography
              variant="body2"
              sx={{ fontSize: "18px", color: "#e0e0e0", my: 4 }}
            >
              Experience unparalleled trust in product authenticity with our cutting-edge blockchain technology. Scan, verify, and protect against counterfeits effortlessly.
            </Typography>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <Link to="/scanner">
                <CustomButton
                  backgroundColor="#0F1B4C"
                  color="#fff"
                  buttonText="Scan QR"
                  heroBtn={true}
                />
              </Link>

              {/* External link to Project 2 — opens in a new tab/window */}
              <a
                href={PROJECT2_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none' }}
                aria-label="Open Project 2 (Sharechain)"
              >
                <CustomButton
                  backgroundColor="#fff"
                  color="#0F1B4C"
                  buttonText="Open Sharechain App"
                  heroBtn={true}
                />
              </a>
            </div>
          </Box>
        </CustomBox>
      </Container>
    </Box>
  );
};

export default Hero;
