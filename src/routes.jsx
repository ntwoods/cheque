import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './auth/googleAuth.js';
import Login from './pages/Login.jsx';
import Entry from './pages/Entry.jsx';
import Dashboard from './pages/Dashboard.jsx';

function RequireAuth({ children, roles }) {
  const { auth } = useAuth();
  const role = auth?.user?.role;

  if (!auth || !auth.idToken) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function RoleRedirect() {
  const { auth } = useAuth();
  const role = auth?.user?.role;

  if (!auth) {
    return <Navigate to="/login" replace />;
  }

  return <Navigate to={role === 'ENTRY' ? '/entry' : '/dashboard'} replace />;
}

export default function RoutesView() {
  const { auth } = useAuth();
  const role = auth?.user?.role;

  return (
    <Routes>
      <Route
        path="/login"
        element={auth ? <Navigate to={role === 'ENTRY' ? '/entry' : '/dashboard'} replace /> : <Login />}
      />
      <Route
        path="/entry"
        element={
          <RequireAuth roles={['ENTRY', 'ADMIN', 'CALLER']}>
            <Entry />
          </RequireAuth>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RequireAuth roles={['ADMIN', 'CALLER', 'VIEWER']}>
            <Dashboard />
          </RequireAuth>
        }
      />
      <Route path="/" element={<RoleRedirect />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
