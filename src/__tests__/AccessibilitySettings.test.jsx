import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import AccessibilitySettings from '../components/Settings/AccessibilitySettings';
import { LanguageProvider } from '../context/LanguageContext';

describe('AccessibilitySettings Component', () => {
  const renderWithContext = () => {
    return render(
      <LanguageProvider>
        <AccessibilitySettings />
      </LanguageProvider>
    );
  };

  it('renders preferences panel', () => {
    renderWithContext();
    expect(screen.getByText(/Preferences/i)).toBeDefined();
  });

  it('toggles high contrast mode', () => {
    renderWithContext();
    const btn = screen.getByText(/High Contrast/i);
    fireEvent.click(btn);
    // Since document.body manipulation happens in useEffect, we check class list
    expect(document.body.classList.contains('high-contrast')).toBe(true);
    
    // Toggle off
    fireEvent.click(btn);
    expect(document.body.classList.contains('high-contrast')).toBe(false);
  });

  it('toggles large text mode', () => {
    renderWithContext();
    const btn = screen.getByText(/Large Text/i);
    fireEvent.click(btn);
    expect(document.documentElement.style.fontSize).toBe('120%');
    
    // Toggle off
    fireEvent.click(btn);
    expect(document.documentElement.style.fontSize).toBe('100%');
  });
});
