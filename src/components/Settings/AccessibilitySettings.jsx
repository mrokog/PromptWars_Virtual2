import React, { useEffect, useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { Settings, Eye, Type, Volume2 } from 'lucide-react';

export default function AccessibilitySettings() {
  const { language, toggleLanguage } = useLanguage();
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

  return (
    <div className="a11y-panel card">
      <h3 className="section-title"><Settings size={20} className="icon-heading" /> Preferences</h3>
      <div className="settings-grid">
        <button onClick={toggleLanguage} className="btn-toggle">
          🌐 {language === 'en' ? 'Switch to Hindi (हिंदी)' : 'Switch to English'}
        </button>
        <button 
          onClick={() => setHighContrast(!highContrast)} 
          className={`btn-toggle ${highContrast ? 'active' : ''}`}
          aria-pressed={highContrast}
        >
          <Eye size={18} /> High Contrast
        </button>
        <button 
          onClick={() => setLargeText(!largeText)} 
          className={`btn-toggle ${largeText ? 'active' : ''}`}
          aria-pressed={largeText}
        >
          <Type size={18} /> Large Text
        </button>
        <button 
          onClick={() => setVoiceAssist(!voiceAssist)} 
          className={`btn-toggle ${voiceAssist ? 'active' : ''}`}
          aria-pressed={voiceAssist}
        >
          <Volume2 size={18} /> Voice Assist {voiceAssist ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
