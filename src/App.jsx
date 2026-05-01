import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import AppLayout from './components/AppLayout';
import ErrorBoundary from './components/ErrorBoundary';
import HomePage from './pages/HomePage';
import AddTaskPage from './pages/AddTaskPage';
import AboutPage from './pages/AboutPage';
import TasksPage from './pages/TasksPage';
import './App.css';

/**
 * Error boundary + router + feature routes. Task state lives in TaskProvider.
 */
function App() {
  return (
    <ErrorBoundary>
      <TaskProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<HomePage />} />
              <Route path="tasks" element={<TasksPage />} />
              <Route path="add-task" element={<AddTaskPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </TaskProvider>
    </ErrorBoundary>
  );
}

export default App;
