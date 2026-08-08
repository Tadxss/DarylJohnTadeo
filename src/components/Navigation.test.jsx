import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Navigation from './Navigation';

describe('Navigation', () => {
  it('renders a nav button for each section', () => {
    render(<Navigation />);
    for (const section of ['About', 'Experience', 'Skills', 'Projects', 'Contact']) {
      expect(screen.getByRole('button', { name: section })).toBeInTheDocument();
    }
  });

  it('scrolls to the matching section id when a nav button is clicked', async () => {
    const target = document.createElement('div');
    target.id = 'about';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);

    render(<Navigation />);
    await userEvent.click(screen.getByRole('button', { name: 'About' }));

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    target.remove();
  });
});
