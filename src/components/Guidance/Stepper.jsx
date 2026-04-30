import React, { useState, useCallback } from 'react';
import PropTypes from 'prop-types';
import { useLanguage } from '../../context/LanguageContext';
import { CheckCircle2, Circle } from 'lucide-react';

/**
 * Stepper guides the user through the 3-step voter registration process.
 * Highly optimized for performance.
 */
const Stepper = React.memo(function Stepper() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState(1);

  const steps = [
    { id: 1, title: t('step1'), desc: t('step1Desc') },
    { id: 2, title: t('step2'), desc: t('step2Desc') },
    { id: 3, title: t('step3'), desc: t('step3Desc') },
  ];

  const handleStepClick = useCallback((id) => {
    setActiveStep(id);
  }, []);

  return (
    <div className="stepper-container card">
      <h2 className="section-title">Registration Process</h2>
      <div className="stepper-layout">
        {steps.map((step) => (
          <div 
            key={step.id} 
            className={`step-item ${activeStep >= step.id ? 'active' : ''}`}
            onClick={() => handleStepClick(step.id)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                handleStepClick(step.id);
              }
            }}
            aria-current={activeStep === step.id ? 'step' : undefined}
          >
            <div className="step-icon">
              {activeStep > step.id ? (
                <CheckCircle2 className="text-primary" />
              ) : activeStep === step.id ? (
                <Circle className="text-primary fill-current" />
              ) : (
                <Circle className="text-muted" />
              )}
            </div>
            <div className="step-content">
              <h3>{step.title}</h3>
              {activeStep === step.id && (
                <p className="step-desc">{step.desc}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <div className="progress-bar">
        <div 
          className="progress-fill" 
          style={{ width: `${(activeStep / steps.length) * 100}%` }}
        />
      </div>
    </div>
  );
});

Stepper.propTypes = {};

export default Stepper;
