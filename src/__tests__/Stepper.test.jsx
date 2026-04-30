import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Stepper from '../components/Guidance/Stepper';
import { LanguageProvider } from '../context/LanguageContext';

describe('Stepper Component', () => {
  const renderWithContext = () => {
    return render(
      <LanguageProvider>
        <Stepper />
      </LanguageProvider>
    );
  };

  it('renders correctly with English text', () => {
    renderWithContext();
    expect(screen.getByText(/Registration Process/i)).toBeDefined();
    expect(screen.getByText(/Age 18\+ and Indian Citizen/i)).toBeDefined();
  });

  it('changes active step on click', () => {
    renderWithContext();
    const step2 = screen.getByRole('heading', { level: 3, name: /Registration/i });
    fireEvent.click(step2);
    // Since step 2 is active, step 2 desc should be visible
    expect(screen.getByText(/Fill Form 6 to get Voter ID/i)).toBeDefined();
  });

  it('changes active step on keyboard enter', () => {
    renderWithContext();
    const steps = screen.getAllByRole('button');
    // Press enter on the third step
    fireEvent.keyDown(steps[2], { key: 'Enter', code: 'Enter' });
    expect(screen.getByText(/Check your name in voter list and find booth/i)).toBeDefined();
  });
});
