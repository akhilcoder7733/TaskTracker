import React from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/system";
import { motion } from "framer-motion";

const MotionButton = motion(Button);

const StyledButton = styled(MotionButton)(({ theme, variantstyle }) => {
  const isDanger = variantstyle === "danger";
  const isOutlined = variantstyle === "outlined";

  return {
    borderRadius: "12px",
    textTransform: "none",
    fontWeight: 700,
    letterSpacing: "0.4px",
    padding: "0.8rem 1.5rem",
    fontSize: "1rem",
    overflow: "hidden",
    border: isOutlined ? `2px solid ${theme.palette.primary.main}` : "none",
    color: isOutlined
      ? theme.palette.primary.main
      : theme.palette.getContrastText(theme.palette.primary.main),
    background: isDanger
      ? `linear-gradient(135deg, #ff1744, #ff616f)`
      : isOutlined
      ? "transparent"
      : theme.palette.mode === "light"
      ? `linear-gradient(135deg, ${theme.palette.primary.main}, #64b5f6)`
      : `linear-gradient(135deg, #90caf9, ${theme.palette.secondary.main})`,
    transition: "all 0.3s ease",
    boxShadow: isOutlined
      ? "none"
      : isDanger
      ? "0 6px 20px rgba(255,23,68,0.25)"
      : theme.palette.mode === "light"
      ? "0 6px 20px rgba(25,118,210,0.25)"
      : "0 6px 20px rgba(144,202,249,0.25)",
    "&:hover": {
      transform: "translateY(-4px) scale(1.03)",
      boxShadow: isDanger
        ? "0 10px 25px rgba(255,23,68,0.35)"
        : theme.palette.mode === "light"
        ? "0 10px 25px rgba(25,118,210,0.35)"
        : "0 10px 25px rgba(144,202,249,0.35)",
      background: isDanger
        ? `linear-gradient(135deg, #ff4569, #ff1744)`
        : undefined,
    },
    "&:active": {
      transform: "scale(0.96)",
    },
    "&:disabled": {
      opacity: 0.6,
      cursor: "not-allowed",
    },
    [theme.breakpoints.down("sm")]: {
      fontSize: "0.9rem",
      padding: "0.7rem 1.2rem",
    },
  };
});

const CustomButton = ({ children, variantstyle = "primary", ...props }) => {
  return (
    <StyledButton
      variantstyle={variantstyle}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      disableElevation
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default CustomButton;
