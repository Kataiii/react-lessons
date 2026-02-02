import React from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { Layout } from "./components/Layout/Layout";
import LoginForm from "./components/LoginForm/LoginForm";
import { ThemeProvider } from "./contexts/ThemeContext";
import MainPage from "./pages/MainPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import TaskPage from "./pages/TaskPage";
import TasksPage from "./pages/TasksPage";
import { AUTH_URL, MAIN_URL, TASKS_URL, TASK_URL } from "./types/paths";

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <Routes>
        <Route path={MAIN_URL} element={<Layout />}>
          <Route index element={<MainPage />} />
          <Route path={TASKS_URL} element={<TasksPage />} />
          <Route path={TASK_URL} element={<TaskPage />} />
        </Route>
        <Route path={AUTH_URL} element={<LoginForm />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </ThemeProvider>
  );
};

export default App;
