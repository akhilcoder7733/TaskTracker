import React, { createContext, useState, useContext } from 'react';
import fakeTasks from '../utils/fakeTasks';
import { LoadingContext } from './LoadingContext';
import { ToastContext } from './ToastContext';
import { DialogContext } from './DialogContext';
import { v4 as uuidv4 } from 'uuid';

export const TasksContext = createContext();

const TasksProvider = ({ children }) => {
  const [tasks, setTasks] = useState(fakeTasks);
  const { setLoading } = useContext(LoadingContext);
  const { notify } = useContext(ToastContext);
  const { openDialog } = useContext(DialogContext);

  const delay = (ms = 800) => new Promise((res) => setTimeout(res, ms));

  const createTask = async (payload) => {
    openDialog('Create this task?', async () => {
      setLoading(true);
      await delay(900);
      const newTask = {
        id: uuidv4(),
        title: payload.title,
        description: payload.description || '',
        priority: payload.priority || 'Low',
        createdAt: Date.now(),
        dueAt: payload.dueAt || Date.now() + 1000 * 60 * 60 * 24,
        subtasks: payload.subtasks ? Number(payload.subtasks) : 0,
        completedSubtasks: 0,
      };
      setTasks((p) => [newTask, ...p]);
      setLoading(false);
      notify('Task created', 'success');
    });
  };

  const updateTask = async (id, updates) => {
    openDialog('Save changes to this task?', async () => {
      setLoading(true);
      await delay(800);
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t))
      );
      setLoading(false);
      notify('Task updated', 'success');
    });
  };

  const deleteTask = async (id) => {
    openDialog('Delete this task? This action cannot be undone.', async () => {
      setLoading(true);
      await delay(700);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setLoading(false);
      notify('Task deleted', 'info');
    });
  };

  const toggleCompleteTask = async (id) => {
    openDialog('Mark this task as completed?', async () => {
      setLoading(true);
      await delay(600);
      setTasks((prev) =>
        prev.map((t) =>
          t.id === id
            ? {
                ...t,
                completed: !t.completed,
                completedSubtasks: !t.completed ? t.subtasks : 0,
              }
            : t
        )
      );
      setLoading(false);
      notify('Task status updated', 'success');
    });
  };

  return (
    <TasksContext.Provider
      value={{ tasks, createTask, updateTask, deleteTask, toggleCompleteTask }}
    >
      {children}
    </TasksContext.Provider>
  );
};

export default TasksProvider;
