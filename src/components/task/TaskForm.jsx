import React, { useEffect } from "react";
import { styled } from "@mui/system";
import { Box, Typography, TextField, Button, ToggleButton, ToggleButtonGroup } from "@mui/material";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

const FormBox = styled(Box)(({ theme }) => ({
  width: "100%",
  maxWidth: 520,
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(135deg, rgba(45,30,30,1), rgba(25,45,45,1))"
      : "linear-gradient(135deg, #daaaceff, #f8f9fb)",
  padding: "1.75rem",
  borderRadius: 16,
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 8px 30px rgba(0,0,0,0.5)"
      : "0 8px 30px rgba(0,0,0,0.08)",
  [theme.breakpoints.down("sm")]: {
    padding: "1.25rem",
    margin: "0 1rem",
  },
}));

const Row = styled(Box)(({ theme }) => ({
  display: "flex",
  gap: "0.75rem",
  marginTop: "0.75rem",
  [theme.breakpoints.down("sm")]: { flexDirection: "column" },
}));

const PrioritySelector = styled(ToggleButtonGroup)(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  width: "100%",
  "& .MuiToggleButton-root": {
    flex: 1,
    textTransform: "none",
    borderRadius: "8px",
    fontWeight: 600,
    fontSize: "0.9rem",
    padding: "0.6rem",
    border: "none",
    color: theme.palette.text.primary,
    transition: "all 0.25s ease",
    "&:not(:last-child)": { marginRight: "0.5rem" },
    "&.Mui-selected": {
      color: "#fff",
      transform: "scale(1.05)",
    },
    "&.High": {
      backgroundColor: "rgba(255, 82, 82, 0.15)",
      "&.Mui-selected": { backgroundColor: "#f44336" },
    },
    "&.Medium": {
      backgroundColor: "rgba(255, 193, 7, 0.15)",
      "&.Mui-selected": { backgroundColor: "#ffb300" },
    },
    "&.Low": {
      backgroundColor: "rgba(76, 175, 80, 0.15)",
      "&.Mui-selected": { backgroundColor: "#4caf50" },
    },
  },
}));

const TaskForm = ({ initialValues = {}, onClose = () => {}, mode = "create", onSubmit }) => {
  const { register, handleSubmit, reset, formState, setValue, watch } = useForm({
    defaultValues: {
      title: "",
      description: "",
      priority: "Low",
      subtasks: 0,
      dueAt: "",
      ...initialValues,
    },
  });

  const currentPriority = watch("priority");

  useEffect(() => {
    reset({ ...initialValues });
  }, [initialValues, reset]);

  const submit = (data) => {
    data.subtasks = Number(data.subtasks || 0);
    const payload = { ...data, dueAt: data.dueAt ? new Date(data.dueAt).getTime() : undefined };
    onSubmit(payload);
    onClose();
  };

  return (
    <FormBox component={motion.div} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
      <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
        {mode === "create" ? "Create New Task" : "Edit Task"}
      </Typography>

      <form onSubmit={handleSubmit(submit)}>
        <TextField
          label="Title"
          fullWidth
          {...register("title", { required: "Title is required" })}
          error={!!formState.errors.title}
          helperText={formState.errors.title?.message}
        />

        <TextField
          label="Description"
          fullWidth
          multiline
          rows={3}
          sx={{ mt: 1 }}
          {...register("description")}
        />

        <Row>
          {/* ✅ Custom Priority Selector */}
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" sx={{ mb: 0.5, fontWeight: 600 }}>
              Priority
            </Typography>
            <PrioritySelector
              value={currentPriority}
              exclusive
              onChange={(_, val) => val && setValue("priority", val)}
            >
              <ToggleButton value="High" className="High">
                🔥 High
              </ToggleButton>
              <ToggleButton value="Medium" className="Medium">
                ⚡ Medium
              </ToggleButton>
              <ToggleButton value="Low" className="Low">
                🌿 Low
              </ToggleButton>
            </PrioritySelector>
          </Box>

          <TextField label="Subtasks" type="number" fullWidth {...register("subtasks")} />

          <TextField
            label="Due Date & Time"
            type="datetime-local"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register("dueAt")}
          />
        </Row>

        <Row sx={{ justifyContent: "flex-end", mt: 2 }}>
          <Button variant="outlined" color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="contained"
            type="submit"
            sx={{
              px: 3,
              fontWeight: 600,
              textTransform: "none",
              borderRadius: 2,
            }}
          >
            {mode === "create" ? "Create Task" : "Save Changes"}
          </Button>
        </Row>
      </form>
    </FormBox>
  );
};

export default TaskForm;
