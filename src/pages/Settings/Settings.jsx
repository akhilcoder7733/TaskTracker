import React, { useState, useContext } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  Paper,
  Switch,
  Button,
  Select,
  MenuItem,
  Slider,
  TextField,
} from "@mui/material";
import { motion } from "framer-motion";
import { DialogContext } from "../../contexts/DialogContext";
import { LoadingContext } from "../../contexts/LoadingContext";
import { ToastContext } from "../../contexts/ToastContext";

// ---------- Styled Components ----------
const PageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "100vh",
  padding: "2rem",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "2rem",
  [theme.breakpoints.down("md")]: {
    padding: "1.5rem",
  },
  [theme.breakpoints.down("sm")]: {
    padding: "1rem",
  },
}));

const Section = styled(motion(Paper))(({ theme }) => ({
  width: "100%",
  maxWidth: "900px",
  padding: "1.75rem",
  borderRadius: 18,
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 8px 28px rgba(0,0,0,0.5)"
      : "0 6px 18px rgba(0,0,0,0.08)",
  backgroundColor: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: {
    padding: "1.25rem",
  },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  fontSize: "1.25rem",
  marginBottom: "1rem",
  color: theme.palette.text.primary,
}));

const SettingRow = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  flexWrap: "wrap",
  gap: "1rem",
  marginBottom: "1rem",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    alignItems: "flex-start",
  },
}));

const ActionBar = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  gap: "1rem",
  marginTop: "1.5rem",
  flexWrap: "wrap",
}));

// ---------- Motion Variants ----------
const reveal = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

// ---------- Component ----------
const Settings = () => {
  const { openDialog } = useContext(DialogContext);
  const { setLoading } = useContext(LoadingContext);
  const { notify } = useContext(ToastContext);

  const [settings, setSettings] = useState({
    darkMode: false,
    notifications: true,
    soundAlerts: true,
    autoSave: false,
    reminderFrequency: "daily",
    focusLevel: 50,
    username: "TaskMaster",
  });

  const handleChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    openDialog("Do you want to save these changes?", async () => {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 1200));
      setLoading(false);
      notify("Settings saved successfully!", "success");
    });
  };

  const handleReset = () => {
    openDialog("Reset all settings to default?", async () => {
      setLoading(true);
      await new Promise((res) => setTimeout(res, 1000));
      setSettings({
        darkMode: false,
        notifications: true,
        soundAlerts: true,
        autoSave: false,
        reminderFrequency: "daily",
        focusLevel: 50,
        username: "TaskMaster",
      });
      setLoading(false);
      notify("Settings reset to default.", "info");
    });
  };

  return (
    <PageContainer>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Typography
          variant="h4"
          fontWeight={800}
          textAlign="center"
          sx={{
            mb: 0.5,
            background: "linear-gradient(90deg,#1976d2,#42a5f5)",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          App Settings
        </Typography>
        <Typography textAlign="center" color="text.secondary">
          Customize your TaskTracker experience ⚙️
        </Typography>
      </motion.div>

      {/* GENERAL SETTINGS */}
      <Section variants={reveal} initial="hidden" whileInView="visible">
        <SectionTitle>General</SectionTitle>

        <SettingRow>
          <Typography>Dark Mode</Typography>
          <Switch
            checked={settings.darkMode}
            onChange={(e) => handleChange("darkMode", e.target.checked)}
          />
        </SettingRow>

        <SettingRow>
          <Typography>Auto-Save Tasks</Typography>
          <Switch
            checked={settings.autoSave}
            onChange={(e) => handleChange("autoSave", e.target.checked)}
          />
        </SettingRow>

        <SettingRow>
          <Typography>Display Name</Typography>
          <TextField
            size="small"
            value={settings.username}
            onChange={(e) => handleChange("username", e.target.value)}
          />
        </SettingRow>
      </Section>

      {/* NOTIFICATIONS SETTINGS */}
      <Section variants={reveal} initial="hidden" whileInView="visible">
        <SectionTitle>Notifications</SectionTitle>

        <SettingRow>
          <Typography>Enable Notifications</Typography>
          <Switch
            checked={settings.notifications}
            onChange={(e) => handleChange("notifications", e.target.checked)}
          />
        </SettingRow>

        <SettingRow>
          <Typography>Play Sound Alerts</Typography>
          <Switch
            checked={settings.soundAlerts}
            onChange={(e) => handleChange("soundAlerts", e.target.checked)}
          />
        </SettingRow>

        <SettingRow>
          <Typography>Reminder Frequency</Typography>
          <Select
            size="small"
            value={settings.reminderFrequency}
            onChange={(e) =>
              handleChange("reminderFrequency", e.target.value)
            }
          >
            <MenuItem value="daily">Daily</MenuItem>
            <MenuItem value="weekly">Weekly</MenuItem>
            <MenuItem value="monthly">Monthly</MenuItem>
          </Select>
        </SettingRow>
      </Section>

      {/* PRODUCTIVITY SETTINGS */}
      <Section variants={reveal} initial="hidden" whileInView="visible">
        <SectionTitle>Productivity</SectionTitle>

        <SettingRow>
          <Typography>Focus Mode Intensity</Typography>
          <Slider
            value={settings.focusLevel}
            onChange={(e, v) => handleChange("focusLevel", v)}
            valueLabelDisplay="auto"
            min={0}
            max={100}
          />
        </SettingRow>

        <SettingRow>
          <Typography>Daily Task Goal</Typography>
          <TextField
            size="small"
            type="number"
            inputProps={{ min: 1, max: 50 }}
            placeholder="Enter goal"
          />
        </SettingRow>
      </Section>

      {/* ACCOUNT SETTINGS */}
      <Section variants={reveal} initial="hidden" whileInView="visible">
        <SectionTitle>Account</SectionTitle>

        <SettingRow>
          <Typography>Email</Typography>
          <TextField
            size="small"
            type="email"
            placeholder="you@example.com"
          />
        </SettingRow>

        <SettingRow>
          <Typography>Password</Typography>
          <TextField
            size="small"
            type="password"
            placeholder="••••••••"
          />
        </SettingRow>
      </Section>

      {/* ACTIONS */}
      <Section variants={reveal} initial="hidden" whileInView="visible">
        <ActionBar>
          <Button variant="outlined" color="inherit" onClick={handleReset}>
            Reset to Default
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleSave}
            sx={{
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              px: 3,
            }}
          >
            Save Changes
          </Button>
        </ActionBar>
      </Section>
    </PageContainer>
  );
};

export default Settings;
