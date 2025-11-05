import React from "react";
import { styled, Box, Typography } from "@mui/material";
import { ClipLoader } from "react-spinners";
import { motion, AnimatePresence } from "framer-motion";

const StyledLoaderBox = styled(Box)(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  background:
    theme.palette.mode === "light"
      ? "radial-gradient(circle at 20% 20%, rgba(240,240,255,0.9), rgba(255,255,255,0.85))"
      : "radial-gradient(circle at 20% 20%, rgba(10,10,20,0.95), rgba(0,0,0,0.85))",
  backdropFilter: "blur(6px)",
  zIndex: 9999,
  overflow: "hidden",
}));

const FloatingGlow = styled(motion.div)(({ theme }) => ({
  position: "absolute",
  width: "250px",
  height: "250px",
  borderRadius: "50%",
  background:
    theme.palette.mode === "light"
      ? "radial-gradient(circle, rgba(25,118,210,0.2), transparent 70%)"
      : "radial-gradient(circle, rgba(144,202,249,0.15), transparent 70%)",
  filter: "blur(40px)",
}));

const LoaderText = styled(Typography)(({ theme }) => ({
  marginTop: "1.5rem",
  fontWeight: 600,
  fontSize: "1.1rem",
  letterSpacing: "0.8px",
  color: theme.palette.text.primary,
}));

const FullPageLoader = () => {
  return (
    <AnimatePresence>
      <StyledLoaderBox
        component={motion.div}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Animated glowing background */}
        <FloatingGlow
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, -20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Loader spinner with floating animation */}
        <motion.div
          animate={{
            y: [0, -10, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <ClipLoader
            size={65}
            color={themeColor()}
            speedMultiplier={1.1}
          />
        </motion.div>

        {/* Animated loading text */}
        <LoaderText
          component={motion.div}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Loading awesome stuff...
        </LoaderText>
      </StyledLoaderBox>
    </AnimatePresence>
  );
};

// Helper function for color based on theme mode
const themeColor = () => {
  if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
    return "#90caf9";
  }
  return "#1976d2";
};

export default FullPageLoader;
