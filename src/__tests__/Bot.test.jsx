import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ElectionBot from '../components/Chatbot/ElectionBot';
import { LanguageProvider } from '../context/LanguageContext';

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
    vi.useFakeTimers();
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

    // Fast-forward mock timer to get bot reply
    vi.advanceTimersByTime(1000);

    expect(screen.getByText(/To vote in India, you must be a citizen/i)).toBeInTheDocument();
    vi.useRealTimers();
  });
});
