import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/googleAuth.js';

export default function Header() {
  const navigate = useNavigate();
  const { auth, clearAuth } = useAuth();

  const onLogout = () => {
    clearAuth();
    navigate('/login');
  };

  return (
    <header className="header">
      <div>
        <h1>Cheque Tracking System</h1>
        <p className="subtle">Event log tracking with role-based access</p>
      </div>
      <div className="header-user">
        <div className="header-user-meta">
          <div className="header-user-name">{auth?.user?.name || ''}</div>
          <div className="header-user-role">{auth?.user?.role || ''}</div>
        </div>
        <button className="btn btn-outline" onClick={onLogout} type="button">
          Sign out
        </button>
      </div>
    </header>
  );
}
