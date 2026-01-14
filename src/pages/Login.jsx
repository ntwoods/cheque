import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { initGoogleSignIn, renderGoogleButton, useAuth } from '../auth/googleAuth.js';
import { api } from '../api/client.js';

export default function Login() {
  const navigate = useNavigate();
  const { setAuth } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    initGoogleSignIn({
      onCredential: async (credential) => {
        try {
          setLoading(true);
          setError('');
          const profile = await api.authMe(credential);
          const authPayload = { idToken: credential, user: profile };
          setAuth(authPayload);
          navigate(profile.role === 'ENTRY' ? '/entry' : '/dashboard');
        } catch (err) {
          setError(err.message || 'Login failed');
        } finally {
          setLoading(false);
        }
      },
      onError: (err) => setError(err.message),
    });

    renderGoogleButton('google-signin');
    if (window.google && window.google.accounts && window.google.accounts.id) {
      window.google.accounts.id.prompt();
    }
  }, [navigate, setAuth]);

  return (
    <div className="login-page">
      <div className="login-card">
        <h1>Cheque Tracking System</h1>
        <p className="subtle">Sign in with your authorized Google account.</p>
        {error ? <div className="error">{error}</div> : null}
        <div id="google-signin" className="google-button" />
        {loading ? <div className="subtle">Verifying account...</div> : null}
      </div>
    </div>
  );
}
