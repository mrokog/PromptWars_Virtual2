import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import BoothLocator from '../components/Maps/BoothLocator';
import { LanguageProvider } from '../context/LanguageContext';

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
    vi.useFakeTimers();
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

    vi.advanceTimersByTime(1500);

    await waitFor(() => {
      expect(screen.getByText('Govt. Primary School, Sector 14')).toBeInTheDocument();
      expect(screen.getByText(/Constituency:/i)).toBeInTheDocument();
    });

    vi.useRealTimers();
  });
});
