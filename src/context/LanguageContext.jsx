import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    welcome: 'Welcome to Election Assistant India',
    botIntro: 'I can help you understand the election process, check eligibility, and find your polling booth.',
    checkEligibility: 'Check Eligibility',
    register: 'Register to Vote',
    findBooth: 'Find Polling Booth',
    step1: 'Eligibility',
    step1Desc: 'Age 18+ and Indian Citizen.',
    step2: 'Registration',
    step2Desc: 'Fill Form 6 to get Voter ID.',
    step3: 'Polling Booth',
    step3Desc: 'Check your name in voter list and find booth.',
    step4: 'Voting Day',
    pinPlaceholder: 'Enter PIN Code (e.g., 110001)'
  },
  hi: {
    welcome: 'चुनाव सहायक भारत में आपका स्वागत है',
    botIntro: 'मैं आपको चुनाव प्रक्रिया समझने, योग्यता जांचने और अपना मतदान केंद्र खोजने में मदद कर सकता हूं।',
    checkEligibility: 'योग्यता जांचें',
    register: 'वोट देने के लिए पंजीकरण करें',
    findBooth: 'मतदान केंद्र खोजें',
    step1: 'योग्यता',
    step1Desc: 'आयु 18+ और भारतीय नागरिक।',
    step2: 'पंजीकरण',
    step2Desc: 'वोटर आईडी प्राप्त करने के लिए फॉर्म 6 भरें।',
    step3: 'मतदान केंद्र',
    step3Desc: 'मतदाता सूची में अपना नाम जांचें और बूथ खोजें।',
    step4: 'मतदान का दिन',
    pinPlaceholder: 'पिन कोड दर्ज करें (उदा. 110001)'
  }
};

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'hi' : 'en');
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
