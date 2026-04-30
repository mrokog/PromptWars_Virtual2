import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ElectionBot from '../components/Chatbot/ElectionBot';
import { LanguageProvider } from '../context/LanguageContext';

vi.mock('firebase/app', () => ({ initializeApp: vi.fn() }));
vi.mock('firebase/auth', () => ({ getAuth: vi.fn() }));
vi.mock('firebase/firestore', () => ({ getFirestore: vi.fn() }));
vi.mock('firebase/analytics', () => ({ getAnalytics: vi.fn(), isSupported: vi.fn(() => Promise.resolve(false)), logEvent: vi.fn() }));

describe('ElectionBot Component', () => {
  it('renders welcome message', () => {
    render(
      <LanguageProvider>
        <ElectionBot />
      </LanguageProvider>
    );
    expect(screen.getByText(/Welcome to Election Assistant India/i)).toBeInTheDocument();
  });

  it('can send a message and get a response', async () => {
    render(
      <LanguageProvider>
        <ElectionBot />
      </LanguageProvider>
    );

    const input = screen.getByPlaceholderText('Ask a question...');
    const sendButton = screen.getByRole('button', { name: /send message/i });

    fireEvent.change(input, { target: { value: 'eligible' } });
    fireEvent.click(sendButton);

    expect(screen.getByText('eligible')).toBeInTheDocument();

    // Wait for bot reply (wrapped in act via waitFor)
    await waitFor(() => {
      expect(screen.getByText(/To vote in India, you must be an Indian citizen/i)).toBeInTheDocument();
    }, { timeout: 3000 });
  });
});
