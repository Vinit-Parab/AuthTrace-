import { Box, styled, Typography } from "@mui/material";
import React from "react";

import CustomButton from "./CustomButton";

const Guide = () => {
  const CustomBox = styled(Box)(({ theme }) => ({
    width: "30%",
    [theme.breakpoints.down("md")]: {
      width: "85%",
    },
  }));



  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "5rem",
      }}
    >
      <div
        style={{
          width: "5%",
          height: "5px",
          backgroundColor: "#000339",
          margin: "0 auto",
        }}
      ></div>

      <Typography
        variant="h3"
        sx={{ fontSize: "35px", fontWeight: "bold", color: "#000339", my: 3 }}
      >
        How it works?
      </Typography>

      <CustomBox>
        <Typography
          variant="body2"
          sx={{
            fontSize: "16px",
            fontWeight: "500",
            color: "#5A6473",
            textAlign: "center",
            marginBottom: "2rem",
          }}
        >
          Discover how our innovative blockchain-powered platform revolutionizes product verification. Each item receives a unique, tamper-proof digital identity stored securely on the blockchain. Simply scan the QR code or input the ID to instantly confirm authenticity, track supply chain history, and safeguard against fraud. Empowering consumers and businesses with transparent, decentralized trust.
        </Typography>
      </CustomBox>



      <CustomButton
        backgroundColor="#0F1B4C"
        color="#fff"
        buttonText="Learn More"
        guideBtn={true}
      />
    </Box>
  );
};

export default Guide;
