import React from "react";
import { styled } from "@mui/system";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

// ---------- Styled Components ----------
const SplashWrapper = styled(Box)(({ theme }) => ({
  width: "100vw",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background:
    theme.palette.mode === "dark"
      ? "radial-gradient(circle at center, #0f141a 0%, #0b0e11 100%)"
      : "radial-gradient(circle at center, #e3f2fd 0%, #ffffff 100%)",
  color: theme.palette.text.primary,
  overflow: "hidden",
  position: "relative",
  textAlign: "center",
  [theme.breakpoints.down("sm")]: {
    padding: "1rem",
  },
}));

const SplashLogo = styled(motion(Typography))(({ theme }) => ({
  fontWeight: 800,
  fontSize: "2.8rem",
  letterSpacing: "1px",
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(90deg, #42a5f5, #64b5f6, #1976d2)"
      : "linear-gradient(90deg, #1976d2, #42a5f5, #64b5f6)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  textShadow:
    theme.palette.mode === "dark"
      ? "0 0 20px rgba(66,165,245,0.3)"
      : "0 0 10px rgba(25,118,210,0.15)",
  [theme.breakpoints.down("sm")]: {
    fontSize: "2rem",
  },
}));

const Tagline = styled(motion(Typography))(({ theme }) => ({
  color:
    theme.palette.mode === "dark"
      ? "rgba(255,255,255,0.7)"
      : "rgba(0,0,0,0.6)",
  fontWeight: 400,
  fontSize: "1rem",
  marginTop: "0.5rem",
  [theme.breakpoints.down("sm")]: {
    fontSize: "0.9rem",
  },
}));

const LoaderContainer = styled(Box)(({ theme }) => ({
  marginTop: "2rem",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "0.6rem",
}));

const Dot = styled(motion.span)(({ theme }) => ({
  width: 12,
  height: 12,
  borderRadius: "50%",
  backgroundColor:
    theme.palette.mode === "dark" ? "#42a5f5" : theme.palette.primary.main,
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 0 10px rgba(66,165,245,0.5)"
      : "0 0 8px rgba(25,118,210,0.25)",
  [theme.breakpoints.down("sm")]: {
    width: 10,
    height: 10,
  },
}));

// ---------- Animation Variants ----------
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.8, ease: "easeInOut" },
  },
  exit: { opacity: 0, transition: { duration: 0.5 } },
};

const textVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

// ---------- Component ----------
const SplashScreen = () => {
  const dots = [0, 1, 2, 3];

  return (
    <SplashWrapper
      component={motion.div}
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Animated Logo */}
      <SplashLogo variants={textVariants} initial="hidden" animate="visible">
        TaskTracker
      </SplashLogo>

      {/* Tagline */}
      <Tagline
        variants={textVariants}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.3 }}
      >
        Streamline your day. Track your progress. Stay productive. 🚀
      </Tagline>

      {/* Dotted Loading Animation */}
      <LoaderContainer>
        {dots.map((i) => (
          <Dot
            key={i}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </LoaderContainer>
    </SplashWrapper>
  );
};

export default SplashScreen;
