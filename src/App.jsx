import React, { useEffect, useMemo, useState } from 'react';
import { HashRouter } from 'react-router-dom';
import RoutesView from './routes.jsx';
import { AuthContext } from './auth/googleAuth.js';

const STORAGE_KEY = 'cts_auth';

function loadStoredAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function saveStoredAuth(auth) {
  if (!auth) {
    localStorage.removeItem(STORAGE_KEY);
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
}

export default function App() {
  const [auth, setAuth] = useState(() => loadStoredAuth());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    saveStoredAuth(auth);
  }, [auth]);

  const clearAuth = () => setAuth(null);

  const value = useMemo(
    () => ({
      auth,
      setAuth,
      clearAuth,
    }),
    [auth]
  );

  if (!ready) {
    return null;
  }

  return (
    <AuthContext.Provider value={value}>
      <HashRouter>
        <RoutesView />
      </HashRouter>
    </AuthContext.Provider>
  );
}
