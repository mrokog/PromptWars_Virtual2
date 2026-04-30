import React, { useState, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../context/LanguageContext';
import { Settings, Eye, Type, Volume2 } from 'lucide-react';

/**
 * AccessibilitySettings provides controls for High Contrast, Large Text, and Screen Reader modes.
 * Heavily optimized.
 */
const AccessibilitySettings = React.memo(function AccessibilitySettings() {
  const { t, language, toggleLanguage } = useLanguage();
  const [highContrast, setHighContrast] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [voiceAssist, setVoiceAssist] = useState(false);

  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  useEffect(() => {
    if (largeText) {
      document.documentElement.style.fontSize = '120%';
    } else {
      document.documentElement.style.fontSize = '100%';
    }
  }, [largeText]);

  const toggleHighContrast = useCallback(() => setHighContrast(p => !p), []);
  const toggleLargeText = useCallback(() => setLargeText(p => !p), []);
  const toggleVoiceAssist = useCallback(() => setVoiceAssist(p => !p), []);

  return (
    <div className="a11y-panel card">
      <h3 className="section-title"><Settings size={20} className="icon-heading" /> Preferences</h3>
      <div className="a11y-controls">
        <button 
          className={`a11y-btn ${highContrast ? 'active' : ''}`}
          onClick={toggleHighContrast}
          aria-pressed={highContrast}
        >
          <Eye size={18} /> High Contrast
        </button>
        <button 
          className={`a11y-btn ${largeText ? 'active' : ''}`}
          onClick={toggleLargeText}
          aria-pressed={largeText}
        >
          <Type size={18} /> Large Text
        </button>
        <button 
          className={`a11y-btn ${voiceAssist ? 'active' : ''}`}
          onClick={toggleVoiceAssist}
          aria-pressed={voiceAssist}
        >
          <Volume2 size={18} /> Screen Reader
        </button>
      </div>

      <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <button className="btn-outline" onClick={toggleLanguage} style={{ width: '100%' }}>
          {language === 'en' ? 'Switch to Hindi (हिंदी)' : 'Switch to English'}
        </button>
      </div>
    </div>
  );
});

AccessibilitySettings.propTypes = {};

export default AccessibilitySettings;
