import React, { useContext, useMemo } from "react";
import { styled } from "@mui/system";
import { Box, Typography, Grid, Paper, Divider } from "@mui/material";
import TaskList from "../../components/task/TaskList";
import { TasksContext } from "../../contexts/TasksContext";

const PageBox = styled(Box)(({ theme }) => ({
  padding: "1.5rem",
  [theme.breakpoints.down("sm")]: { padding: "0.75rem" },
}));

const StatCard = styled(Paper)(({ theme }) => ({
  padding: "1.25rem",
  borderRadius: 16,
  background:
    theme.palette.mode === "dark"
      ? "linear-gradient(145deg, rgba(105, 70, 70, 0.9), rgba(45,45,45,0.8))"
      : "linear-gradient(145deg, #e9b8d6ff, #f7f9fc)",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 4px 18px rgba(0,0,0,0.4)"
      : "0 8px 20px rgba(0,0,0,0.06)",
  textAlign: "center",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "translateY(-4px)",
    boxShadow:
      theme.palette.mode === "dark"
        ? "0 6px 24px rgba(0,0,0,0.5)"
        : "0 10px 28px rgba(0,0,0,0.1)",
  },
}));

const Tasks = () => {
  const { tasks } = useContext(TasksContext);

  const stats = useMemo(() => {
    const total = tasks.length;
    const byPriority = tasks.reduce(
      (acc, t) => {
        acc[t.priority] = (acc[t.priority] || 0) + 1;
        return acc;
      },
      { High: 0, Medium: 0, Low: 0 }
    );
    const overdue = tasks.filter((t) => t.dueAt < Date.now()).length;
    return { total, byPriority, overdue };
  }, [tasks]);

  return (
    <PageBox>
      <Typography variant="h5" sx={{ fontWeight: 700, mb: 2 }}>
        Task Overview
      </Typography>

      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={4}>
          <StatCard>
            <Typography variant="subtitle2" color="text.secondary">
              Total Tasks
            </Typography>
            <Typography variant="h4" sx={{ mt: 0.5, fontWeight: 700 }}>
              {stats.total}
            </Typography>
          </StatCard>
        </Grid>

        <Grid item xs={12} sm={4}>
          <StatCard>
            <Typography variant="subtitle2" color="text.secondary">
              Priority (H / M / L)
            </Typography>
            <Typography variant="h5" sx={{ mt: 0.5, fontWeight: 700 }}>
              {stats.byPriority.High} / {stats.byPriority.Medium} / {stats.byPriority.Low}
            </Typography>
          </StatCard>
        </Grid>

        <Grid item xs={12} sm={4}>
          <StatCard>
            <Typography variant="subtitle2" color="text.secondary">
              Overdue Tasks
            </Typography>
            <Typography variant="h5" sx={{ mt: 0.5, fontWeight: 700, color: "error.main" }}>
              {stats.overdue}
            </Typography>
          </StatCard>
        </Grid>
      </Grid>

      <Divider sx={{ mb: 2 }} />
      <TaskList />
    </PageBox>
  );
};

export default Tasks;
