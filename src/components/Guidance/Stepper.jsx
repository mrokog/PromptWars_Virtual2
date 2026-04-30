import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { CheckCircle2, Circle } from 'lucide-react';

export default function Stepper() {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);

  const steps = [
    { id: 1, title: t('step1'), description: 'Age 18+ and Indian Citizen.' },
    { id: 2, title: t('step2'), description: 'Fill Form 6 to get Voter ID.' },
    { id: 3, title: t('step3'), description: 'Check your name in voter list and find booth.' },
    { id: 4, title: t('step4'), description: 'Carry valid ID and cast your vote.' },
  ];

  return (
    <div className="stepper-container card">
      <h2 className="section-title">Your Election Journey</h2>
      <div className="stepper-layout">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={`step-item ${currentStep >= step.id ? 'active' : ''}`}
            onClick={() => setCurrentStep(step.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && setCurrentStep(step.id)}
            aria-current={currentStep === step.id ? "step" : undefined}
          >
            <div className="step-icon">
              {currentStep > step.id ? (
                <CheckCircle2 className="text-primary" />
              ) : currentStep === step.id ? (
                <Circle className="text-primary fill-current" />
              ) : (
                <Circle className="text-muted" />
              )}
            </div>
            <div className="step-content">
              <h3>{step.title}</h3>
              {currentStep === step.id && (
                <p className="step-desc">{step.description}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${(currentStep / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
}
