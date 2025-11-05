import React from "react";
import { useNProgress } from "@tanem/react-nprogress";
import { styled } from "@mui/system";
import { Box } from "@mui/material";

const GradientBar = styled(Box)(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "3px",
  transformOrigin: "left",
  zIndex: 9999,
  background: theme.palette.mode === "light"
    ? "linear-gradient(90deg, #1976d2 0%, #9c27b0 100%)" // blue → purple
    : "linear-gradient(90deg, #0c5896ff 0%, #b234c9ff 100%)", // lighter variant for dark mode
  boxShadow:
    theme.palette.mode === "light"
      ? "0 0 10px rgba(25,118,210,0.5), 0 0 5px rgba(156,39,176,0.4)"
      : "0 0 10px rgba(144,202,249,0.5), 0 0 5px rgba(206,147,216,0.4)",
  [theme.breakpoints.down("sm")]: {
    height: "2px",
  },
}));

const TopProgressBar = ({ isAnimating }) => {
  const { animationDuration, isFinished, progress } = useNProgress({
    isAnimating,
  });

  return (
    <Box
      sx={{
        opacity: isFinished ? 0 : 1,
        transition: `opacity ${animationDuration}ms ease-in-out`,
      }}
    >
      <GradientBar
        sx={{
          transform: `scaleX(${progress})`,
          transition: `transform ${animationDuration}ms ease-in-out`,
        }}
      />
    </Box>
  );
};

export default TopProgressBar;
