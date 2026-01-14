import React, { createContext, useContext } from 'react';

export const GOOGLE_CLIENT_ID =
  import.meta.env.VITE_GOOGLE_CLIENT_ID ||
  '360849757137-agopfs0m8rgmcj541ucpg22btep5olt3.apps.googleusercontent.com';

export const AuthContext = createContext({
  auth: null,
  setAuth: () => {},
  clearAuth: () => {},
});

export function useAuth() {
  return useContext(AuthContext);
}

export function initGoogleSignIn({ onCredential, onError }) {
  if (!window.google || !window.google.accounts || !window.google.accounts.id) {
    if (onError) {
      onError(new Error('Google Identity Services not loaded'));
    }
    return;
  }

  window.google.accounts.id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    callback: (response) => {
      if (response && response.credential) {
        onCredential(response.credential);
      } else if (onError) {
        onError(new Error('No credential returned'));
      }
    },
  });
}

export function renderGoogleButton(elementId) {
  const el = document.getElementById(elementId);
  if (!el || !window.google || !window.google.accounts || !window.google.accounts.id) {
    return;
  }

  window.google.accounts.id.renderButton(el, {
    theme: 'outline',
    size: 'large',
    width: 260,
    shape: 'pill',
  });
}
