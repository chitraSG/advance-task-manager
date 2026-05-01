import { useCallback, useEffect, useMemo, useState } from 'react';
import { TaskContext } from './task-context';

const STORAGE_KEY = 'advance-task-manager-tasks';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState(loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((payload) => {
    const task = {
      id: crypto.randomUUID(),
      name: payload.name?.trim() ?? '',
      description: payload.description?.trim() ?? '',
      dueDate: payload.dueDate || '',
      priority: payload.priority ?? 'normal',
      done: false,
      createdAt: new Date().toISOString(),
    };
    if (!task.name) return;
    setTasks((prev) => [task, ...prev]);
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const value = useMemo(
    () => ({ tasks, addTask, toggleTask, deleteTask }),
    [tasks, addTask, toggleTask, deleteTask],
  );

  return (
    <TaskContext.Provider value={value}>{children}</TaskContext.Provider>
  );
}
