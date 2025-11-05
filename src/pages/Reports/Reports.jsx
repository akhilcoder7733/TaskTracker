import React, { useMemo, useEffect, useState } from "react";
import { styled } from "@mui/system";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Chip,
  LinearProgress,
} from "@mui/material";
import { faker } from "@faker-js/faker";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// ---------- Styled Components ----------
const PageContainer = styled(Box)(({ theme }) => ({
  width: "100%",
  minHeight: "100vh",
  padding: "2rem",
  display: "flex",
  flexDirection: "column",
  gap: "2rem",
  [theme.breakpoints.down("md")]: { padding: "1.5rem" },
  [theme.breakpoints.down("sm")]: { padding: "1rem" },
}));

const Section = styled(motion(Paper))(({ theme }) => ({
  borderRadius: 16,
  padding: "1.75rem",
  boxShadow:
    theme.palette.mode === "dark"
      ? "0 8px 30px rgba(0,0,0,0.5)"
      : "0 8px 24px rgba(0,0,0,0.1)",
  backgroundColor: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: { padding: "1.25rem" },
}));

const SectionTitle = styled(Typography)(({ theme }) => ({
  fontWeight: 700,
  marginBottom: "1rem",
  color: theme.palette.text.primary,
}));

const ChartWrapper = styled(Box)(() => ({
  width: "100%",
  height: 300,
}));

const Row = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  gap: "1.5rem",
  justifyContent: "space-between",
  [theme.breakpoints.down("sm")]: { flexDirection: "column" },
}));

// ✅ NEW: Responsive table wrapper
const TableWrapper = styled(Box)(({ theme }) => ({
  width: "100%",
  overflowX: "auto",
  overflowY: "hidden",
  borderRadius: "12px",
  boxShadow:
    theme.palette.mode === "dark"
      ? "inset 0 0 0 1px rgba(255,255,255,0.05)"
      : "inset 0 0 0 1px rgba(0,0,0,0.08)",
  "&::-webkit-scrollbar": {
    height: 8,
  },
  "&::-webkit-scrollbar-thumb": {
    backgroundColor:
      theme.palette.mode === "dark"
        ? "rgba(255,255,255,0.15)"
        : "rgba(0,0,0,0.2)",
    borderRadius: 10,
  },
  "& table": {
    minWidth: "720px",
    borderCollapse: "separate",
    borderSpacing: "0 6px",
  },
}));

// Sticky header styling
const StyledTableHead = styled(TableHead)(({ theme }) => ({
  position: "sticky",
  top: 0,
  backgroundColor:
    theme.palette.mode === "dark" ? "#1f1f1f" : theme.palette.grey[100],
  "& th": {
    fontWeight: 700,
    color: theme.palette.text.primary,
    whiteSpace: "nowrap",
  },
}));

const COLORS = ["#1976d2", "#4caf50", "#ff9800", "#f44336", "#9c27b0"];

// ---------- Motion Variants ----------
const reveal = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// ---------- Component ----------
const Reports = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    // Generate fake task report data
    const reports = Array.from({ length: 10 }).map(() => ({
      id: faker.string.uuid(),
      taskName: faker.hacker.phrase(),
      owner: faker.person.fullName(),
      status: faker.helpers.arrayElement(["Completed", "In Progress", "Overdue"]),
      priority: faker.helpers.arrayElement(["High", "Medium", "Low"]),
      completion: faker.number.int({ min: 40, max: 100 }),
      dueDate: faker.date.future().toLocaleDateString("en-GB"),
    }));
    setData(reports);
  }, []);

  // Fake chart data
  const statusChart = useMemo(
    () => [
      { name: "Completed", value: faker.number.int({ min: 15, max: 40 }) },
      { name: "In Progress", value: faker.number.int({ min: 10, max: 30 }) },
      { name: "Overdue", value: faker.number.int({ min: 5, max: 15 }) },
    ],
    []
  );

  const trendChart = useMemo(
    () =>
      Array.from({ length: 6 }).map(() => ({
        month: faker.date.month({ abbreviated: true }),
        performance: faker.number.int({ min: 40, max: 100 }),
        productivity: faker.number.int({ min: 30, max: 90 }),
      })),
    []
  );

  const teamChart = useMemo(
    () =>
      Array.from({ length: 5 }).map(() => ({
        name: faker.person.firstName(),
        tasks: faker.number.int({ min: 5, max: 30 }),
      })),
    []
  );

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
          Reports & Analytics
        </Typography>
        <Typography textAlign="center" color="text.secondary">
          Insightful visualizations and detailed reports powered by Faker.js 📊
        </Typography>
      </motion.div>

      {/* Summary Section */}
      <Section variants={reveal} initial="hidden" animate="visible">
        <SectionTitle>Summary Overview</SectionTitle>
        <Row>
          {statusChart.map((s, i) => (
            <Box key={i} flex="1" minWidth={200}>
              <Typography variant="subtitle1" fontWeight={600}>
                {s.name}
              </Typography>
              <LinearProgress
                variant="determinate"
                value={s.value}
                sx={{
                  height: 10,
                  borderRadius: 5,
                  my: 0.5,
                  "& .MuiLinearProgress-bar": {
                    backgroundColor: COLORS[i % COLORS.length],
                  },
                }}
              />
              <Typography variant="body2">{s.value}%</Typography>
            </Box>
          ))}
        </Row>
      </Section>

      {/* Charts Section */}
      <Row>
        <Section
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{ flex: 1, minWidth: 320 }}
        >
          <SectionTitle>Task Status Distribution</SectionTitle>
          <ChartWrapper>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={statusChart}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  label
                >
                  {statusChart.map((entry, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </Section>

        <Section
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          sx={{ flex: 2, minWidth: 320 }}
        >
          <SectionTitle>Performance Trend (6 Months)</SectionTitle>
          <ChartWrapper>
            <ResponsiveContainer>
              <LineChart data={trendChart}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="performance"
                  stroke="#1976d2"
                  strokeWidth={3}
                />
                <Line
                  type="monotone"
                  dataKey="productivity"
                  stroke="#4caf50"
                  strokeWidth={3}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartWrapper>
        </Section>
      </Row>

      {/* Team Productivity */}
      <Section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionTitle>Team Productivity</SectionTitle>
        <ChartWrapper>
          <ResponsiveContainer>
            <BarChart data={teamChart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#42a5f5" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartWrapper>
      </Section>

      {/* ✅ Responsive Detailed Table */}
      <Section
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <SectionTitle>Detailed Task Report</SectionTitle>
        <TableWrapper>
          <Table size="small" stickyHeader>
            <StyledTableHead>
              <TableRow>
                <TableCell>Task</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell>Priority</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Completion</TableCell>
                <TableCell>Due Date</TableCell>
              </TableRow>
            </StyledTableHead>
            <TableBody>
              {data.map((row) => (
                <TableRow
                  key={row.id}
                  hover
                  sx={{
                    backgroundColor: "action.hover",
                    "&:hover": {
                      backgroundColor: "action.selected",
                    },
                  }}
                >
                  <TableCell>{row.taskName}</TableCell>
                  <TableCell>{row.owner}</TableCell>
                  <TableCell>
                    <Chip
                      label={row.priority}
                      color={
                        row.priority === "High"
                          ? "error"
                          : row.priority === "Medium"
                          ? "warning"
                          : "success"
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={row.status}
                      color={
                        row.status === "Completed"
                          ? "success"
                          : row.status === "Overdue"
                          ? "error"
                          : "warning"
                      }
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">
                      {row.completion}%
                    </Typography>
                  </TableCell>
                  <TableCell>{row.dueDate}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableWrapper>
      </Section>
    </PageContainer>
  );
};

export default Reports;
