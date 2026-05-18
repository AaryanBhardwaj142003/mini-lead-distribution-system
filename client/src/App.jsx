import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from './hooks/useAuth';
import { ProtectedRoute } from './components/ProtectedRoute';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { AgentDashboard } from './pages/AgentDashboard';
import { ManageAgents } from './pages/ManageAgents';
import { CreateLead } from './pages/CreateLead';

function App() {
  const { user, loading, login, logout, isAuthenticated } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-slate-50">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={
            isAuthenticated ? (
              <Navigate
                to={user?.role === 'Admin' ? '/admin' : '/agent'}
                replace
              />
            ) : (
              <Login onLogin={login} />
            )
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute requiredRole="Admin" user={user}>
              <AdminDashboard user={user} onLogout={logout} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/agents"
          element={
            <ProtectedRoute requiredRole="Admin" user={user}>
              <ManageAgents user={user} onLogout={logout} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/create-lead"
          element={
            <ProtectedRoute requiredRole="Admin" user={user}>
              <CreateLead user={user} onLogout={logout} />
            </ProtectedRoute>
          }
        />

        {/* Agent Routes */}
        <Route
          path="/agent"
          element={
            <ProtectedRoute requiredRole="Agent" user={user}>
              <AgentDashboard user={user} onLogout={logout} />
            </ProtectedRoute>
          }
        />

        {/* Catch All */}
        <Route
          path="/"
          element={
            isAuthenticated ? (
              <Navigate
                to={user?.role === 'Admin' ? '/admin' : '/agent'}
                replace
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
