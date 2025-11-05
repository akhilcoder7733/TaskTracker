import React from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  Button,
  Paper,
  Divider,
} from "@mui/material";
import { motion } from "framer-motion";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import RocketLaunchIcon from "@mui/icons-material/RocketLaunch";
import CustomButton from "../../components/common/Buttons/CustomButton";

// ---------- Styled Components ----------
const PageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "100vh",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  padding: "2rem 1rem",
  overflowX: "hidden",
  [theme.breakpoints.down("sm")]: { padding: "1.5rem 0.5rem" },
}));

const HeroSection = styled(Box)(({ theme }) => ({
  textAlign: "center",
  padding: "4rem 2rem",
  maxWidth: "900px", 
  [theme.breakpoints.down("sm")]: { padding: "3rem 1rem" },
}));

const FeatureContainer = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "stretch",
  gap: "1.5rem",
  maxWidth: "1000px",
  width: "100%",
  marginTop: "2rem",
}));

const FeatureCard = styled(Paper)(({ theme }) => ({
  flex: "1 1 280px",
  minWidth: "260px",
  padding: "2rem",
  borderRadius: 16,
  textAlign: "center",
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(145deg, #20242a, #181b1f)"
      : "linear-gradient(145deg, #ffffff, #f7f9fc)",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 8px 30px rgba(0,0,0,0.5)"
      : "0 8px 25px rgba(0,0,0,0.08)",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-6px)",
  },
}));

const StatBox = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "2rem",
  width: "100%",
  maxWidth: "900px",
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(255,255,255,0.05)"
      : "rgba(0,0,0,0.03)",
  borderRadius: 16,
  padding: "2rem",
  marginTop: "3rem",
  textAlign: "center",
}));

const TestimonialContainer = styled(Box)(({ theme }) => ({
  marginTop: "4rem",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  alignItems: "stretch",
  gap: "1.5rem",
  width: "100%",
  maxWidth: "1000px",
}));

const TestimonialCard = styled(Paper)(({ theme }) => ({
  flex: "1 1 280px",
  minWidth: "260px",
  padding: "1.5rem",
  borderRadius: 16,
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(135deg, #1e1e1e, #2a2a2a)"
      : "linear-gradient(135deg, #ffffff, #f5f5f5)",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 6px 20px rgba(0,0,0,0.4)"
      : "0 6px 20px rgba(0,0,0,0.1)",
}));

const CTASection = styled(Box)(({ theme }) => ({
  marginTop: "5rem",
  textAlign: "center",
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(90deg, #1976d2, #42a5f5)"
      : "linear-gradient(90deg, #2196f3, #64b5f6)",
  color: "#fff",
  borderRadius: 20,
  padding: "3rem 1rem",
  width: "100%",
  maxWidth: "1000px",
}));

// ---------- Motion Variants ----------
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// ---------- Component ----------
const Home = () => {
  const features = [
    {
      icon: <TaskAltIcon sx={{ fontSize: 50, color: "#4caf50" }} />,
      title: "Smart Task Management",
      desc: "Organize, prioritize, and track your tasks effortlessly with intelligent suggestions.",
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: 50, color: "#ff9800" }} />,
      title: "Deadline Tracking",
      desc: "Never miss a deadline again — get reminders and insights on upcoming tasks.",
    },
    {
      icon: <EmojiEventsIcon sx={{ fontSize: 50, color: "#f44336" }} />,
      title: "Goal Achievement",
      desc: "Set personal or team goals, and celebrate milestones with progress charts.",
    },
  ];

  const testimonials = [
    {
      name: "Samantha",
      role: "Project Manager",
      quote:
        "TaskTracker helps me keep my remote team aligned. The analytics and reminders are game-changers!",
    },
    {
      name: "Michael",
      role: "Freelancer",
      quote:
        "I love the simple UI and how easy it is to manage multiple projects at once. Super smooth!",
    },
    {
      name: "Arjun",
      role: "Startup Founder",
      quote:
        "The best task app I've used. It actually makes me want to complete my daily goals!",
    },
  ];

  const stats = [
    { label: "Tasks Completed", value: "12,340+" },
    { label: "Active Users", value: "4,500+" },
    { label: "Teams Created", value: "980+" },
  ];

  return (
    <PageContainer>
      {/* HERO SECTION */}
      <HeroSection
        component={motion.div}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
      >
        <Typography
          variant="h3"
          fontWeight={800}
          sx={{
            background: "linear-gradient(90deg,#1976d2,#42a5f5)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            mb: 2,
          }}
        >
          Welcome to TaskTracker
        </Typography>
        <Typography variant="h6" color="text.secondary" mb={3}>
          Simplify your productivity, organize your goals, and crush your tasks
          — all in one powerful workspace.
        </Typography>
        <CustomButton
          variant="contained"
          size="large"
          sx={{
            borderRadius: 3,
            px: 4,
            py: 1,
            fontWeight: 600,
            textTransform: "none",
          }}
        >
          Get Started
        </CustomButton>
      </HeroSection>

      {/* FEATURES SECTION */}
      <FeatureContainer>
        {features.map((feature, i) => (
          <FeatureCard
            key={i}
            component={motion.div}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {feature.icon}
            <Typography variant="h6" fontWeight={700} mt={2}>
              {feature.title}
            </Typography>
            <Typography variant="body2" color="text.secondary" mt={1}>
              {feature.desc}
            </Typography>
          </FeatureCard>
        ))}
      </FeatureContainer>

      {/* QUICK STATS */}
      <StatBox
        component={motion.div}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {stats.map((stat, i) => (
          <Box key={i}>
            <Typography variant="h4" fontWeight={800} color="primary">
              {stat.value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {stat.label}
            </Typography>
          </Box>
        ))}
      </StatBox>

      {/* TESTIMONIALS */}
      <Box textAlign="center" mt={6}>
        <Typography variant="h5" fontWeight={700} mb={3}>
          What Our Users Say
        </Typography>
        <TestimonialContainer>
          {testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              component={motion.div}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <Typography variant="body2" color="text.secondary" mb={2}>
                “{t.quote}”
              </Typography>
              <Divider sx={{ mb: 1 }} />
              <Typography fontWeight={600}>{t.name}</Typography>
              <Typography variant="caption" color="text.secondary">
                {t.role}
              </Typography>
            </TestimonialCard>
          ))}
        </TestimonialContainer>
      </Box>

      {/* CTA SECTION */}
      <CTASection
        component={motion.div}
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <RocketLaunchIcon sx={{ fontSize: 60, mb: 2 }} />
        <Typography variant="h5" fontWeight={700} mb={1}>
          Boost Your Productivity Today 🚀
        </Typography>
        <Typography variant="body1" mb={2}>
          Start tracking your tasks, collaborating with teams, and achieving
          your goals faster than ever.
        </Typography>
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#fff",
            color: "#1976d2",
            px: 4,
            py: 1,
            fontWeight: 600,
            borderRadius: 3,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.9)",
            },
          }}
        >
          Try TaskTracker Now
        </Button>
      </CTASection>
    </PageContainer>
  );
};

export default Home;
