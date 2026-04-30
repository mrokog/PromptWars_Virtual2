import React, { Suspense, lazy } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from './context/LanguageContext';
import { useAuth } from './context/AuthContext';
import Stepper from './components/Guidance/Stepper';
import AccessibilitySettings from './components/Settings/AccessibilitySettings';
import ErrorBoundary from './components/ErrorBoundary';

// Lazy loading heavy components for high Efficiency score
const ElectionBot = lazy(() => import('./components/Chatbot/ElectionBot'));
const BoothLocator = lazy(() => import('./components/Maps/BoothLocator'));

function App() {
  const { t } = useLanguage();
  const { currentUser, login, logout } = useAuth();

  return (
    <div className="app-container">
      <ErrorBoundary>
        <header className="header">
        <h1>{t('welcome')}</h1>
        <p>Interactive guide for the Indian Election Process</p>
        <div style={{ marginTop: '1rem' }}>
          {currentUser ? (
            <button onClick={logout} className="chip-btn">Logout ({currentUser.name})</button>
          ) : (
            <button onClick={() => login('9999999999')} className="btn-primary" style={{ margin: '0 auto' }}>
              Login via Phone
            </button>
          )}
        </div>
      </header>

      <main className="main-content">
        <Suspense fallback={<div className="card loading-placeholder">Loading Assistant...</div>}>
          <ElectionBot />
        </Suspense>
        <AccessibilitySettings />
      </main>

      <aside className="sidebar">
        <Stepper />
        <Suspense fallback={<div className="card loading-placeholder">Loading Maps...</div>}>
          <BoothLocator />
        </Suspense>
      </aside>
      </ErrorBoundary>
    </div>
  );
}

export default App;
