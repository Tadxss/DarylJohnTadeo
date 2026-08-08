import { afterEach, describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Contact from './Contact';
import { submitContactForm } from '../lib/contact';

vi.mock('../lib/contact', () => ({
  submitContactForm: vi.fn(),
}));

describe('Contact', () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it('requires name, email, and message before submission', () => {
    render(<Contact />);
    expect(screen.getByLabelText('Your Name')).toBeRequired();
    expect(screen.getByLabelText('Your Email')).toBeRequired();
    expect(screen.getByLabelText('Message')).toBeRequired();
  });

  it('shows a success state after a successful submission', async () => {
    submitContactForm.mockResolvedValueOnce(true);
    render(<Contact />);

    await userEvent.type(screen.getByLabelText('Your Name'), 'Jane Doe');
    await userEvent.type(screen.getByLabelText('Your Email'), 'jane@example.com');
    await userEvent.type(screen.getByLabelText('Message'), 'Hello there');
    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }));

    await waitFor(() => expect(screen.getByText('Message sent!')).toBeInTheDocument());
    expect(submitContactForm).toHaveBeenCalledWith({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hello there',
    });
  });

  it('shows an error message when submission fails', async () => {
    submitContactForm.mockResolvedValueOnce(false);
    render(<Contact />);

    await userEvent.type(screen.getByLabelText('Your Name'), 'Jane Doe');
    await userEvent.type(screen.getByLabelText('Your Email'), 'jane@example.com');
    await userEvent.type(screen.getByLabelText('Message'), 'Hello there');
    await userEvent.click(screen.getByRole('button', { name: 'Send Message' }));

    await waitFor(() =>
      expect(
        screen.getByText('Something went wrong. Try emailing me directly instead.')
      ).toBeInTheDocument()
    );
  });
});
