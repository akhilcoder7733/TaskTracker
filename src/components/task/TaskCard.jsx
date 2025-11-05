import React, { useEffect, useState, useContext } from "react";
import { styled } from "@mui/system";
import { Box, Typography, IconButton, LinearProgress, Tooltip, Chip, Button } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import { TasksContext } from "../../contexts/TasksContext";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import UndoIcon from "@mui/icons-material/Undo";

const CardBox = styled(Box)(({ theme }) => ({
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(135deg, rgba(45,30,30,1), rgba(25,45,45,1))"
      : "linear-gradient(135deg, #daaaceff, #f8f9fb)",
  borderRadius: "16px",
  padding: "1.25rem",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 4px 18px rgba(0,0,0,0.5)"
      : "0 8px 24px rgba(0,0,0,0.08)",
  display: "flex",
  flexDirection: "column",
  gap: "0.75rem",
  transition: "all 0.3s ease",
  cursor: "default",
  "&:hover": {
    transform: "translateY(-3px)",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 6px 24px rgba(0,0,0,0.6)"
        : "0 10px 28px rgba(0,0,0,0.12)",
  },
}));

const HeaderRow = styled(Box)({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: "0.75rem",
});

const MetaRow = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: "1rem",
  flexWrap: "wrap",
  marginTop: "0.5rem",
});

const PriorityBadge = styled(Chip)(({ priority }) => {
  const colors = {
    High: { bg: "#ffebee", color: "#d32f2f" },
    Medium: { bg: "#fff8e1", color: "#f9a825" },
    Low: { bg: "#e3f2fd", color: "#1976d2" },
  };
  const { bg, color } = colors[priority] || colors.Low;
  return {
    backgroundColor: bg,
    color,
    fontWeight: 600,
    fontSize: "0.8rem",
  };
});

const TaskCard = ({ task, onEditOpen }) => {
  const { deleteTask, toggleCompleteTask } = useContext(TasksContext);
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(task.dueAt));
  

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(getTimeLeft(task.dueAt)), 1000);
    return () => clearInterval(t);
  }, [task.dueAt]);

  return (
    <CardBox>
      <HeaderRow>
        <Box sx={{ flex: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 0.3 }}>
            {task.title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.4 }}>
            {task.description || "No description"}
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
          <PriorityBadge label={task.priority} priority={task.priority} />
          <Tooltip title="Edit task">
            <IconButton
              size="small"
              onClick={() => onEditOpen(task)}
              sx={{ color: "primary.main" }}
            >
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete task">
            <IconButton
              size="small"
              color="error"
              onClick={() => deleteTask(task.id)}
            >
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </HeaderRow>

      <MetaRow>
        <Typography variant="body2" sx={{ fontWeight: 500 }}>
          {task.completedSubtasks}/{task.subtasks} Subtasks
        </Typography>

        <Box sx={{ flex: 1, minWidth: 120 }}>
          <LinearProgress
            variant="determinate"
            value={calcSubtaskProgress(task)}
            sx={{
              height: 8,
              borderRadius: 6,
              backgroundColor: "action.hover",
              "& .MuiLinearProgress-bar": {
                borderRadius: 6,
                transition: "width 0.3s ease",
              },
            }}
          />
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 0.3 }}>
          <AccessTimeIcon fontSize="small" color="action" />
          <Typography variant="caption" color="text.secondary">
            {timeLeft}
          </Typography>
        </Box>
      </MetaRow>

       {/* ✅ New Completed Toggle Section */}
      <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
        <Button
          variant={task.completed ? "outlined" : "contained"}
          color={task.completed ? "inherit" : "success"}
          startIcon={task.completed ? <UndoIcon /> : <CheckCircleIcon />}
          size="small"
          onClick={() => toggleCompleteTask(task.id)}
          sx={{
            textTransform: "none",
            borderRadius: 2,
            fontWeight: 600,
          }}
        >
          {task.completed ? "Mark Incomplete" : "Mark Completed"}
        </Button>
      </Box>
    </CardBox>
  );
};

function calcSubtaskProgress(task) {
  if (!task.subtasks) return 0;
  return Math.round((task.completedSubtasks / task.subtasks) * 100);
}

function getTimeLeft(dueAt) {
  const diff = Math.max(0, dueAt - Date.now());
  const sec = Math.floor(diff / 1000) % 60;
  const min = Math.floor(diff / (1000 * 60)) % 60;
  const hrs = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (diff === 0) return "Due";
  if (days > 0) return `${days}d ${hrs}h`;
  if (hrs > 0) return `${hrs}h ${min}m`;
  if (min > 0) return `${min}m ${sec}s`;
  return `${sec}s`;
}

export default TaskCard;
