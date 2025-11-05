import React from "react";
import { styled, Box, Typography, Button } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

const DialogOverlay = styled(motion.div)(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(0, 0, 0, 0.6)"
      : "rgba(0, 0, 0, 0.4)",
  backdropFilter: "blur(4px)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9998,
}));

const DialogBox = styled(motion.div)(({ theme }) => ({
  backgroundColor: theme.palette.background.paper,
  padding: "2rem",
  borderRadius: "16px",
  minWidth: "320px",
  maxWidth: "90vw",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 0 30px rgba(0, 255, 255, 0.2)"
      : "0 6px 24px rgba(0,0,0,0.15)",
  [theme.breakpoints.down("sm")]: {
    padding: "1.25rem",
    minWidth: "260px",
  },
}));

const ButtonRow = styled(Box)(() => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: "1rem",
  marginTop: "1.5rem",
}));

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.25 } },
  exit: { opacity: 0, transition: { duration: 0.2 } },
};

const dialogVariants = {
  hidden: { opacity: 0, scale: 0.85, y: 20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 20,
      duration: 0.4,
    },
  },
  exit: {
    opacity: 0,
    scale: 0.9,
    y: 30,
    transition: { duration: 0.25 },
  },
};

const CustomDialog = ({ dialog, onClose }) => {
  return (
    <AnimatePresence>
      {dialog.open && (
        <DialogOverlay
          key="overlay"
          variants={overlayVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={onClose}
        >
          <DialogBox
            key="dialog"
            variants={dialogVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
          >
            <Typography
              variant="body1"
              sx={{
                fontWeight: 500,
                textAlign: "center",
                mb: 1,
              }}
            >
              {dialog.message}
            </Typography>

            <ButtonRow>
              <Button
                variant="outlined"
                color="inherit"
                onClick={onClose}
                sx={{
                  borderRadius: 2,
                  px: 2,
                  textTransform: "none",
                }}
              >
                Cancel
              </Button>

              <Button
                variant="contained"
                onClick={() => {
                  dialog.onConfirm?.();
                  onClose();
                }}
                sx={{
                  borderRadius: 2,
                  px: 2.5,
                  textTransform: "none",
                }}
              >
                Confirm
              </Button>
            </ButtonRow>
          </DialogBox>
        </DialogOverlay>
      )}
    </AnimatePresence>
  );
};

export default CustomDialog;
