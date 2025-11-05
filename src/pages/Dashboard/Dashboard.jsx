import React, { useContext, useMemo } from 'react';
import { styled } from '@mui/system';
import {
  Box,
  Typography,
  Paper,
  Chip,
  LinearProgress,
  Divider,
} from '@mui/material';
import { motion } from 'framer-motion';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  AreaChart,
  Area,
} from 'recharts';
import { TasksContext } from '../../contexts/TasksContext';

const MotionBox = motion(Box);

const DashboardContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  width: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '2rem',
  gap: '2rem',
  color: theme.palette.text.primary,
  transition: 'background 0.5s ease',
  [theme.breakpoints.down('sm')]: {
    padding: '1rem',
  },
}));

const Card = styled(Paper)(({ theme }) => ({
  padding: '1.5rem',
  borderRadius: 20,
  background:
    theme.palette.mode === 'dark'
      ? 'linear-gradient(145deg, #141E30, #243B55)'
      : 'linear-gradient(145deg, #ffffff, #f2f4f8)',
  boxShadow:
    theme.palette.mode === 'dark'
      ? '0 0 25px rgba(33,150,243,0.25), 0 0 60px rgba(33,150,243,0.15)'
      : '0 8px 24px rgba(0,0,0,0.08)',
  transition: 'all 0.4s ease',
  '&:hover': {
    transform: 'translateY(-6px) scale(1.02)',
    boxShadow:
      theme.palette.mode === 'dark'
        ? '0 0 30px rgba(0,255,255,0.35), 0 0 60px rgba(0,150,255,0.2)'
        : '0 10px 30px rgba(0,0,0,0.12)',
  },
}));

const Row = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'center',
  gap: '1.5rem',
  width: '100%',
  maxWidth: '1400px',
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: '0.75rem',
  textAlign: 'center',
  color: theme.palette.mode === 'dark' ? '#00e5ff' : theme.palette.text.primary,
  textShadow:
    theme.palette.mode === 'dark'
      ? '0 0 8px rgba(0,229,255,0.6), 0 0 15px rgba(0,229,255,0.3)'
      : 'none',
}));

const COLORS = ['#4caf50', '#ff9800', '#f44336', '#1976d2', '#9c27b0'];

const Dashboard = () => {
  const { tasks } = useContext(TasksContext);

  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const overdue = tasks.filter(
      (t) => !t.completed && new Date(t.dueAt) < new Date()
    ).length;
    return { total, completed, pending, overdue };
  }, [tasks]);

  const pieData = [
    { name: 'Completed', value: stats.completed },
    { name: 'Pending', value: stats.pending },
    { name: 'Overdue', value: stats.overdue },
  ];

  const barData = [
    { priority: 'High', count: 5 },
    { priority: 'Medium', count: 8 },
    { priority: 'Low', count: 4 },
  ];

  const radarData = [
    { metric: 'Efficiency', value: 80 },
    { metric: 'Speed', value: 65 },
    { metric: 'Focus', value: 90 },
    { metric: 'Accuracy', value: 75 },
    { metric: 'Teamwork', value: 85 },
  ];

  const lineData = [
    { day: 'Mon', completed: 3, added: 4 },
    { day: 'Tue', completed: 4, added: 5 },
    { day: 'Wed', completed: 2, added: 3 },
    { day: 'Thu', completed: 6, added: 7 },
    { day: 'Fri', completed: 5, added: 4 },
    { day: 'Sat', completed: 3, added: 2 },
  ];

  const areaData = [
    { month: 'Jan', completed: 10 },
    { month: 'Feb', completed: 15 },
    { month: 'Mar', completed: 20 },
    { month: 'Apr', completed: 25 },
    { month: 'May', completed: 35 },
    { month: 'Jun', completed: 40 },
  ];

  const progress =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  const latestTasks = tasks.slice(0, 5);

  return (
    <DashboardContainer>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <Typography
          variant="h4"
          fontWeight={800}
          sx={{
            textAlign: 'center',
            mb: 1,
            background: 'linear-gradient(90deg,#00e5ff,#00bfa5)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Task Management Dashboard
        </Typography>
        <Typography variant="body2" textAlign="center" color="text.secondary">
          Insightful analytics, glowing visuals, and real-time performance ✨
        </Typography>
      </motion.div>

      {/* Summary Cards */}
      <Row>
        {[
          { label: 'Total Tasks', value: stats.total, color: '#00e5ff' },
          { label: 'Completed', value: stats.completed, color: '#76ff03' },
          { label: 'Pending', value: stats.pending, color: '#ff9800' },
          { label: 'Overdue', value: stats.overdue, color: '#ff1744' },
        ].map((stat, i) => (
          <MotionBox
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Card sx={{ width: 220, textAlign: 'center' }}>
              <Typography
                variant="subtitle1"
                sx={{
                  color: stat.color,
                  textShadow: `0 0 8px ${stat.color}, 0 0 16px ${stat.color}`,
                }}
              >
                {stat.label}
              </Typography>
              <Typography
                variant="h4"
                sx={{
                  color: stat.color,
                  fontWeight: 800,
                  textShadow: `0 0 15px ${stat.color}`,
                }}
              >
                {stat.value}
              </Typography>
            </Card>
          </MotionBox>
        ))}
      </Row>

      {/* Progress Bar */}
      <Card sx={{ maxWidth: 700, width: '90%', textAlign: 'center' }}>
        <SectionTitle>Overall Progress</SectionTitle>
        <LinearProgress
          variant="determinate"
          value={progress}
          sx={{
            height: 14,
            borderRadius: 8,
            backgroundColor: '#1c1c1c',
            '& .MuiLinearProgress-bar': {
              background: 'linear-gradient(90deg,#00e5ff,#76ff03)',
              boxShadow:
                '0 0 20px #00e5ff, 0 0 40px #00e5ff, 0 0 60px #76ff03',
            },
          }}
        />
        <Typography mt={1.2}>{progress}% Completed</Typography>
      </Card>

      {/* Charts */}
      <Row>
        <Card sx={{ width: 380, height: 320 }}>
          <SectionTitle>Task Distribution</SectionTitle>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <defs>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                outerRadius={100}
                label
                filter="url(#glow)"
              >
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ width: 400, height: 320 }}>
          <SectionTitle>Tasks by Priority</SectionTitle>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
              <XAxis dataKey="priority" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#00bcd4" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ width: 400, height: 320 }}>
          <SectionTitle>Performance Metrics</SectionTitle>
          <ResponsiveContainer width="100%" height="85%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#00e5ff" />
              <PolarAngleAxis dataKey="metric" />
              <Radar
                dataKey="value"
                stroke="#00e5ff"
                fill="#00e5ff"
                fillOpacity={0.5}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </Row>

      {/* Line and Area */}
      <Row>
        <Card sx={{ width: 600, height: 300 }}>
          <SectionTitle>Weekly Task Trend</SectionTitle>
          <ResponsiveContainer width="100%" height="85%">
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="completed"
                stroke="#76ff03"
                strokeWidth={3}
              />
              <Line
                type="monotone"
                dataKey="added"
                stroke="#00bcd4"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card sx={{ width: 600, height: 300 }}>
          <SectionTitle>Monthly Completion Rate</SectionTitle>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorComp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00e5ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00bfa5" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2e2e2e" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="completed"
                stroke="#00e5ff"
                fill="url(#colorComp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </Row>

      {/* Recent Tasks */}
      <Card sx={{ width: '90%', maxWidth: '1000px' }}>
        <SectionTitle>Recent Tasks</SectionTitle>
        <Divider sx={{ mb: 1 }} />
        {latestTasks.length > 0 ? (
          latestTasks.map((t, i) => (
            <MotionBox
              key={t.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: t.completed
                  ? 'rgba(76,175,80,0.06)'
                  : 'rgba(255,152,0,0.05)',
                borderRadius: 10,
                p: 1.2,
                mb: 1,
              }}
            >
              <Box>
                <Typography fontWeight={600}>{t.title}</Typography>
                <Typography variant="body2" sx={{ opacity: 0.7 }}>
                  {t.description || 'No description provided'}
                </Typography>
              </Box>
              <Box display="flex" gap={1}>
                <Chip
                  label={t.priority}
                  size="small"
                  color={
                    t.priority === 'High'
                      ? 'error'
                      : t.priority === 'Medium'
                        ? 'warning'
                        : 'success'
                  }
                />
                <Chip
                  label={t.completed ? 'Done' : 'Pending'}
                  size="small"
                  variant="outlined"
                />
              </Box>
            </MotionBox>
          ))
        ) : (
          <Typography sx={{ opacity: 0.7, textAlign: 'center' }}>
            No tasks yet.
          </Typography>
        )}
      </Card>
    </DashboardContainer>
  );
};

export default Dashboard;
