import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AuthPage from './app/auth/AuthPage';
import DashboardPage from './app/dashboard/DashboardPage';
import ChatroomPage from './app/chatroom/ChatroomPage';
import DarkModeToggle from './components/DarkModeToggle';
import { useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';

export default function App() {
  const user = useSelector((state) => state.auth.user);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="flex items-center justify-between p-4 border-b dark:border-gray-700">
        <h1 className="font-bold text-lg">Gemini Clone</h1>
        <DarkModeToggle />
      </header>

      <main className="p-4">
        <Routes>
          <Route path="/auth" element={<AuthPage />} />
          <Route path="/" element={user ? <DashboardPage /> : <Navigate to="/auth" />} />
          <Route path="/chat/:id" element={user ? <ChatroomPage /> : <Navigate to="/auth" />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
}
