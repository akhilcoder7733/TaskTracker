import React from "react";
import { TextField } from "@mui/material";
import { styled } from "@mui/system";
import { motion } from "framer-motion";

const MotionTextField = motion(TextField);

const StyledTextField = styled(MotionTextField)(({ theme }) => ({
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor:
      theme.palette.mode === "light"
        ? theme.palette.background.paper
        : theme.palette.background.default,
    transition: "all 0.3s ease",
    "& fieldset": {
      borderColor: theme.palette.divider,
    },
    "&:hover fieldset": {
      borderColor: theme.palette.primary.main,
      boxShadow:
        theme.palette.mode === "light"
          ? "0 0 8px rgba(25,118,210,0.2)"
          : "0 0 8px rgba(144,202,249,0.3)",
    },
    "&.Mui-focused fieldset": {
      borderColor: theme.palette.primary.main,
      boxShadow:
        theme.palette.mode === "light"
          ? "0 0 10px rgba(25,118,210,0.3)"
          : "0 0 10px rgba(144,202,249,0.4)",
    },
  },
  "& .MuiInputLabel-root": {
    fontWeight: 600,
    color:
      theme.palette.mode === "light"
        ? theme.palette.text.secondary
        : theme.palette.text.primary,
  },
  "& .MuiFormHelperText-root": {
    marginLeft: 0,
    fontSize: "0.75rem",
    opacity: 0.85,
  },
  [theme.breakpoints.down("sm")]: {
    "& .MuiInputBase-root": {
      fontSize: "0.9rem",
      padding: "0.4rem 0.6rem",
    },
  },
}));

const CustomTextField = (props) => (
  <StyledTextField
    fullWidth
    variant="outlined"
    whileFocus={{ scale: 1.01 }}
    whileHover={{ scale: 1.01 }}
    {...props}
  />
);

export default CustomTextField;
