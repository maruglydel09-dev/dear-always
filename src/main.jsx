import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

function showStartupError(message) {
  const status = document.getElementById('startup-status');
  const detail = document.getElementById('startup-message');
  if (status && detail) {
    detail.textContent = message;
    status.querySelector('small').textContent =
      'Please send us a screenshot of this message. No changes to your saved data are involved.';
  }
}

window.addEventListener('error', (event) => {
  const detail = event.message || event.filename || 'A browser loading error occurred.';
  showStartupError('The app could not finish loading: ' + detail);
});

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  const detail = reason && reason.message ? reason.message : String(reason || 'Unknown promise error');
  showStartupError('The app encountered a startup error: ' + detail);
});

class StartupErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error) {
    showStartupError('The page opened, but a component failed: ' + (error?.message || String(error)));
  }
  render() {
    if (this.state.error) {
      return <div style={{ maxWidth: 620, margin: '0 auto', padding: 24, textAlign: 'center' }}>
        <h1 style={{ fontWeight: 400 }}>A little hiccup</h1>
        <p>Dear, Always could not display its page. Please share the error message shown above.</p>
      </div>;
    }
    return this.props.children;
  }
}

function AppStartup() {
  useEffect(() => {
    document.getElementById('startup-status')?.remove();
  }, []);
  return <StartupErrorBoundary><App /></StartupErrorBoundary>;
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<React.StrictMode><AppStartup /></React.StrictMode>);
} else {
  showStartupError('The page container (#root) is missing from index.html.');
}
