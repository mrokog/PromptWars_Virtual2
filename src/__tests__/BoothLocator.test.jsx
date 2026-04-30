import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import BoothLocator from '../components/Maps/BoothLocator';
import { LanguageProvider } from '../context/LanguageContext';

vi.mock('firebase/app', () => ({ initializeApp: vi.fn() }));
vi.mock('firebase/auth', () => ({ getAuth: vi.fn() }));
vi.mock('firebase/firestore', () => ({ getFirestore: vi.fn() }));
vi.mock('firebase/analytics', () => ({ getAnalytics: vi.fn(), isSupported: vi.fn(() => Promise.resolve(false)), logEvent: vi.fn() }));

describe('BoothLocator Component', () => {
  it('renders input for PIN code', () => {
    render(
      <LanguageProvider>
        <BoothLocator />
      </LanguageProvider>
    );
    expect(screen.getByPlaceholderText(/Enter PIN Code/i)).toBeInTheDocument();
  });

  it('searches and displays booth information after valid PIN', async () => {
    render(
      <LanguageProvider>
        <BoothLocator />
      </LanguageProvider>
    );

    const input = screen.getByPlaceholderText(/Enter PIN Code/i);
    const button = screen.getByRole('button');

    fireEvent.change(input, { target: { value: '110001' } });
    fireEvent.click(button);

    expect(button).toBeDisabled();
    expect(screen.getByText('Searching...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('N.D.M.C. Primary School, Hanuman Road')).toBeInTheDocument();
      expect(screen.getByText(/Constituency:/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
