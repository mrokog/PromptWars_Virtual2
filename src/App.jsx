import React from 'react';
import { useLanguage } from './context/LanguageContext';
import { useAuth } from './context/AuthContext';
import ElectionBot from './components/Chatbot/ElectionBot';
import Stepper from './components/Guidance/Stepper';
import BoothLocator from './components/Maps/BoothLocator';
import AccessibilitySettings from './components/Settings/AccessibilitySettings';

function App() {
  const { t } = useLanguage();
  const { currentUser, login, logout } = useAuth();

  return (
    <div className="app-container">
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
        <ElectionBot />
      </main>

      <aside className="sidebar">
        <AccessibilitySettings />
        <Stepper />
        <BoothLocator />
      </aside>
    </div>
  );
}

export default App;
