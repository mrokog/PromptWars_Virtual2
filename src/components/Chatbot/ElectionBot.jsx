import React, { useState, useRef, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../context/LanguageContext';
import { Send, Bot } from 'lucide-react';
import DOMPurify from 'dompurify';
import { analytics } from '../../firebase/config';
import { logEvent } from 'firebase/analytics';

/**
 * ElectionBot provides an interactive conversational AI interface for the user.
 * Features strict DOMPurify sanitization and Firebase Analytics tracking.
 */
const ElectionBot = React.memo(function ElectionBot() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState([
    { id: 1, text: t('welcome') + '! ' + t('botIntro'), sender: 'bot' }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    setMessages(prev => {
      const newMsgs = [...prev];
      if (newMsgs[0].id === 1) {
        newMsgs[0].text = t('welcome') + '! ' + t('botIntro');
      }
      return newMsgs;
    });
  }, [language, t]);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleSend = useCallback((e) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Track analytics event for chat interactions
    if (analytics) {
      logEvent(analytics, 'chat_interaction', { input_length: input.length });
    }

    const sanitizedInput = DOMPurify.sanitize(input);
    const newMsg = { id: Date.now(), text: sanitizedInput, sender: 'user' };
    setMessages(prev => [...prev, newMsg]);
    setInput('');

    // Enhanced AI response logic
    setTimeout(() => {
      let botReply = '';
      const lowerInput = sanitizedInput.toLowerCase();
      
      if (lowerInput.includes('eligible') || lowerInput.includes('योग्यता')) {
        botReply = language === 'en' ? 
          'To vote in India, you must be an Indian citizen, 18 years or older, and registered in the electoral roll. <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">Verify your eligibility at the ECI Portal</a>' : 
          'भारत में वोट देने के लिए, आपको भारतीय नागरिक होना चाहिए, 18 वर्ष या उससे अधिक आयु का होना चाहिए, और मतदाता सूची में पंजीकृत होना चाहिए। <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">ECI पोर्टल पर अपनी योग्यता सत्यापित करें</a>';
      } else if (lowerInput.includes('register') || lowerInput.includes('पंजीकरण')) {
        botReply = language === 'en' ? 
          'You need to fill Form 6 to register as a new voter. <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">Apply online using Form 6 on the ECI Portal</a>' : 
          'नए मतदाता के रूप में पंजीकरण करने के लिए आपको फॉर्म 6 भरना होगा। <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">ECI पोर्टल पर फॉर्म 6 का उपयोग करके ऑनलाइन आवेदन करें</a>';
      } else if (lowerInput.includes('correction') || lowerInput.includes('सुधार')) {
        botReply = language === 'en' ? 
          'To correct details in your Voter ID or shift your constituency, please fill Form 8. <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">Submit Form 8 here</a>' : 
          'अपने वोटर आईडी में विवरण सुधारने या अपना निर्वाचन क्षेत्र बदलने के लिए, कृपया फॉर्म 8 भरें। <br/><br/> <a href="https://voters.eci.gov.in/" target="_blank" class="text-primary" style="text-decoration: underline;">यहाँ फॉर्म 8 जमा करें</a>';
      } else {
        botReply = language === 'en' ? 
          'I am your Election Assistant! Ask me about eligibility, registration, or corrections.' : 
          'मैं आपका चुनाव सहायक हूँ! मुझसे योग्यता, पंजीकरण या सुधार के बारे में पूछें।';
      }
      
      setMessages(prev => [...prev, { id: Date.now()+1, text: botReply, sender: 'bot', isHtml: true }]);
    }, 1000);
  }, [input, language]);

  const handleQuickAction = useCallback((action) => {
    setInput(action);
  }, []);

  return (
    <div className="chatbot-container card">
      <div className="chat-header">
        <Bot size={24} aria-hidden="true" />
        <h2>Election Assistant</h2>
      </div>
      
      <div className="chat-messages" role="log" aria-live="polite">
        {messages.map((msg) => (
          <div key={msg.id} className={`message-bubble ${msg.sender}`}>
            <span className="sr-only">{msg.sender === 'bot' ? 'Assistant:' : 'You:'}</span>
            {msg.isHtml ? (
              <p dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(msg.text, { ADD_ATTR: ['target'] }) }} />
            ) : (
              <p>{msg.text}</p>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      <div className="quick-actions">
        <button onClick={() => handleQuickAction(t('checkEligibility'))} className="chip-btn">
          {t('checkEligibility')}
        </button>
        <button onClick={() => handleQuickAction(t('register'))} className="chip-btn">
          {t('register')}
        </button>
        <button onClick={() => handleQuickAction('Voter ID Correction')} className="chip-btn">
          {language === 'en' ? 'Voter ID Correction' : 'वोटर आईडी सुधार'}
        </button>
        <button onClick={() => handleQuickAction(t('findBooth'))} className="chip-btn">
          {t('findBooth')}
        </button>
      </div>

      <form onSubmit={handleSend} className="chat-input-form">
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a question..."
          aria-label="Ask a question about the election"
          className="chat-input"
        />
        <button type="submit" className="send-btn" aria-label="Send message">
          <Send size={20} />
        </button>
      </form>
    </div>
  );
});

ElectionBot.propTypes = {};

export default ElectionBot;
