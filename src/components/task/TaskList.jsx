// src/components/task/TaskList.jsx
import React, { useContext, useState } from 'react';
import { styled } from '@mui/system';
import {
  Box,
  Grid,
  Fab,
  Typography,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Select,
  MenuItem,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import { TasksContext } from '../../contexts/TasksContext';

const Container = styled(Box)(({ theme }) => ({
  width: '100%',
  marginTop: '1rem',
}));

const FloatingFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  right: 24,
  bottom: 24,
  zIndex: 1400,
  [theme.breakpoints.down('sm')]: {
    right: 16,
    bottom: 16,
  },
}));

// Simple helper for fake created date
const getFakeCreatedDate = () => {
  const daysAgo = Math.floor(Math.random() * 5) + 1;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

const TaskList = () => {
  const { tasks, createTask, updateTask, toggleCompleteTask } =
    useContext(TasksContext);
  const [openForm, setOpenForm] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const openCreate = () => {
    setEditTask(null);
    setOpenForm(true);
  };

  const openEdit = (task) => {
    setEditTask(task);
    setOpenForm(true);
  };

  const closeForm = () => {
    setEditTask(null);
    setOpenForm(false);
  };

  const handleSubmit = (payload) => {
    if (editTask) {
      updateTask(editTask.id, payload);
    } else {
      createTask(payload);
    }
  };

  return (
    <Container>
      <Grid container spacing={2}>
        {tasks.map((t) => (
          <Grid key={t.id} item xs={12} sm={6} md={4}>
            <TaskCard task={t} onEditOpen={openEdit} />
          </Grid>
        ))}
      </Grid>

      <FloatingFab
        color="primary"
        onClick={openCreate}
        aria-label="create-task"
      >
        <AddIcon />
      </FloatingFab>

      {openForm && (
        <Box
          sx={{
            position: 'fixed',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1400,
            backgroundColor: 'rgba(0,0,0,0.2)',
            p: 2,
          }}
          onClick={closeForm}
        >
          <Box onClick={(e) => e.stopPropagation()}>
            <TaskForm
              initialValues={
                editTask
                  ? {
                      title: editTask.title,
                      description: editTask.description,
                      priority: editTask.priority,
                      subtasks: editTask.subtasks,
                      dueAt: editTask.dueAt
                        ? new Date(editTask.dueAt).toISOString().slice(0, 16)
                        : '',
                    }
                  : {}
              }
              mode={editTask ? 'edit' : 'create'}
              onClose={closeForm}
              onSubmit={handleSubmit}
            />
          </Box>
        </Box>
      )}
      {/* 🧾 Combined Tasks Table */}
      <Typography variant="h6" sx={{ mb: 1.5, mt: 3, fontWeight: 700 }}>
        All Tasks
      </Typography>

      {tasks.length > 0 ? (
        <Paper
          sx={{
            width: '100%',
            overflowX: 'auto',
            borderRadius: 2,
            boxShadow: 2,
          }}
        >
          <Table size="small">
            <TableHead>
              <TableRow sx={{ backgroundColor: 'action.hover' }}>
                <TableCell sx={{ fontWeight: 700 }}>Title</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Created</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Due</TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {tasks.map((t) => (
                <TableRow
                  key={t.id}
                  hover
                  sx={{
                    backgroundColor: t.completed
                      ? 'rgba(76, 175, 80, 0.1)'
                      : 'transparent',
                  }}
                >
                  <TableCell>{t.title}</TableCell>
                  <TableCell>{getFakeCreatedDate()}</TableCell>
                  <TableCell>
                    {t.dueAt
                      ? new Date(t.dueAt).toLocaleString('en-GB', {
                          day: '2-digit',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : '—'}
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      value={t.completed ? 'completed' : 'pending'}
                      onChange={() => toggleCompleteTask(t.id)}
                      sx={{
                        textTransform: 'capitalize',
                        fontWeight: 600,
                        color: t.completed ? 'success.main' : 'warning.main',
                      }}
                    >
                      <MenuItem value="pending">Pending</MenuItem>
                      <MenuItem value="completed">Completed</MenuItem>
                    </Select>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      ) : (
        <Typography variant="body2" sx={{ opacity: 0.6, ml: 1 }}>
          No tasks yet — add one using the + button 🚀
        </Typography>
      )}
    </Container>
  );
};

export default TaskList;
