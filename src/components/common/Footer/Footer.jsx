import React, { useContext } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Link,
} from "@mui/material";
import { useForm } from "react-hook-form";
import { ToastContext } from "../../../contexts/ToastContext";
import { motion } from "framer-motion";

// ---------- Styled Components ----------
const FooterContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  padding: "3rem 2rem 2rem",
  backgroundColor:
    theme.palette.mode === "dark" ? "#0b1215" : theme.palette.grey[100],
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "2rem",
  [theme.breakpoints.down("md")]: {
    padding: "2rem 1.5rem",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1.5rem 1rem",
  },
}));

const SubscribeBox = styled(motion(Box))(({ theme }) => ({
  width: "100%",
  maxWidth: "900px",
  borderRadius: "18px",
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(25,45,45,0.9)"
      : "rgba(49, 212, 63, 0.1)",
  padding: "2rem 3rem",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: "2rem",
  [theme.breakpoints.down("md")]: {
    flexDirection: "column",
    textAlign: "center",
    padding: "2rem",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1.5rem",
  },
}));

const SubscribeInput = styled(TextField)(({ theme }) => ({
  "& .MuiInputBase-root": {
    borderRadius: 50,
    paddingLeft: "1rem",
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.08)"
        : theme.palette.grey[200],
  },
  "& input": {
    color: theme.palette.text.primary,
  },
  flexGrow: 1,
  minWidth: "220px",
}));

const SubscribeButton = styled(Button)(({ theme }) => ({
  borderRadius: 50,
  padding: "0.6rem 1.8rem",
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(90deg, #00e5ff, #00bfa5)"
      : "linear-gradient(90deg, #43a047, #66bb6a)",
  fontWeight: 600,
  color: "#fff",
  textTransform: "none",
  "&:hover": {
    opacity: 0.9,
  },
}));

const FooterLinks = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  flexWrap: "wrap",
  width: "100%",
  maxWidth: "1000px",
  color: theme.palette.text.secondary,
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    gap: "1.5rem",
    alignItems: "center",
    textAlign: "center",
  },
}));

const LinkGroup = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: "0.3rem",
  [theme.breakpoints.down("sm")]: {
    alignItems: "center",
  },
}));

// ---------- Motion Variants ----------
const shake = {
  x: [0, -8, 8, -5, 5, 0],
  transition: { duration: 0.4 },
};

const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
};

// ---------- Component ----------
const Footer = () => {
  const { notify } = useContext(ToastContext);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = useForm();

  const onSubmit = (data) => {
    if (!data.email.includes("@")) {
      setError("email", { message: "Please enter a valid email address" });
      notify("Invalid email address ❌", "error");
      return;
    }
    notify("Subscribed successfully 🎉", "success");
    reset();
  };

  return (
    <FooterContainer>
      {/* Newsletter Section */}
      <SubscribeBox
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={reveal}
      >
        <Box flex="1">
          <Typography
            variant="h5"
            sx={{ fontWeight: 700, mb: 1, color: "text.primary" }}
          >
            Subscribe to our newsletter
          </Typography>
          <Typography variant="body2" sx={{ color: "text.secondary" }}>
            Post/Remind the latest tasks, insights, and productivity tips directly in
            your inbox.
          </Typography>
        </Box>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            width: "100%",
            maxWidth: "400px",
          }}
          animate={errors.email ? shake : {}}
        >
          <SubscribeInput
            size="small"
            placeholder="Enter your email"
            {...register("email", { required: "Email is required" })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <SubscribeButton type="submit">Subscribe</SubscribeButton>
        </motion.form>
      </SubscribeBox>

      <Divider sx={{ width: "100%", maxWidth: "1000px", opacity: 0.2 }} />

      {/* Footer Links Section */}
      <FooterLinks
        component={motion.div}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={reveal}
      >
        {/* Brand */}
        <Box sx={{ flex: 1, minWidth: 180 }}>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 0.5,
              color: "text.primary",
            }}
          >
            TaskTracker
          </Typography>
          <Typography variant="body2">
            Simplifying your financial management.
          </Typography>
        </Box>

        {/* Features */}
        <LinkGroup>
          <Typography variant="subtitle2" fontWeight={700}>
            Features
          </Typography>
          <Link href="#" color="inherit" underline="hover">
            Payment
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Card
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Pricing
          </Link>
        </LinkGroup>

        {/* Support */}
        <LinkGroup>
          <Typography variant="subtitle2" fontWeight={700}>
            Support
          </Typography>
          <Link href="#" color="inherit" underline="hover">
            Help
          </Link>
          <Link href="#" color="inherit" underline="hover">
            FAQ
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Contact
          </Link>
        </LinkGroup>

        {/* Legal */}
        <LinkGroup>
          <Typography variant="subtitle2" fontWeight={700}>
            Legal
          </Typography>
          <Link href="#" color="inherit" underline="hover">
            Privacy Policy
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Terms of Service
          </Link>
          <Link href="#" color="inherit" underline="hover">
            Cookies
          </Link>
        </LinkGroup>
      </FooterLinks>

      <Typography
        variant="caption"
        sx={{ opacity: 0.6, mt: 2, textAlign: "center" }}
      >
        © {new Date().getFullYear()} TaskTracker Inc. All rights reserved.
      </Typography>
    </FooterContainer>
  );
};

export default Footer;
