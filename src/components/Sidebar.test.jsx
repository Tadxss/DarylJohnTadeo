import { describe, expect, it, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Sidebar from './Sidebar';
import { useVisitorStats } from '../hooks/useVisitorStats';

vi.mock('../hooks/useVisitorStats', () => ({
  useVisitorStats: vi.fn(),
}));

describe('Sidebar', () => {
  it('renders a nav link for each section', () => {
    useVisitorStats.mockReturnValue({ viewCount: 0, liveViewers: 0, status: 'loading' });
    render(<Sidebar />);
    for (const section of ['About', 'Experience', 'Skills', 'Projects', 'Contact']) {
      expect(screen.getAllByRole('button', { name: section }).length).toBeGreaterThan(0);
    }
  });

  it('renders social links', () => {
    useVisitorStats.mockReturnValue({ viewCount: 0, liveViewers: 0, status: 'loading' });
    render(<Sidebar />);
    expect(screen.getAllByLabelText('GitHub').length).toBeGreaterThan(0);
    expect(screen.getAllByLabelText('LinkedIn').length).toBeGreaterThan(0);
  });

  it('scrolls to the matching section id when a nav link is clicked', async () => {
    useVisitorStats.mockReturnValue({ viewCount: 0, liveViewers: 0, status: 'loading' });
    const target = document.createElement('div');
    target.id = 'about';
    target.scrollIntoView = vi.fn();
    document.body.appendChild(target);

    render(<Sidebar />);
    await userEvent.click(screen.getAllByRole('button', { name: 'About' })[0]);

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    target.remove();
  });

  it('hides visitor stats while loading or on error', () => {
    useVisitorStats.mockReturnValue({ viewCount: 0, liveViewers: 0, status: 'error' });
    render(<Sidebar />);
    expect(screen.queryByText(/views/)).not.toBeInTheDocument();
  });

  it('shows visitor stats once loaded', () => {
    useVisitorStats.mockReturnValue({ viewCount: 1234, liveViewers: 2, status: 'success' });
    render(<Sidebar />);
    expect(screen.getByText('1,234 views')).toBeInTheDocument();
    expect(screen.getByText('2 people viewing now')).toBeInTheDocument();
  });

  it('shows an overflow bubble when live viewers exceed the avatar cap', () => {
    useVisitorStats.mockReturnValue({ viewCount: 1234, liveViewers: 39, status: 'success' });
    render(<Sidebar />);
    expect(screen.getByText('39 people viewing now')).toBeInTheDocument();
    expect(screen.getByText('+35')).toBeInTheDocument();
  });

  it('hides the avatar cluster when nobody else is online', () => {
    useVisitorStats.mockReturnValue({ viewCount: 5, liveViewers: 0, status: 'success' });
    render(<Sidebar />);
    expect(screen.queryByText(/viewing now/)).not.toBeInTheDocument();
  });

  it('opens and closes the mobile drawer', async () => {
    useVisitorStats.mockReturnValue({ viewCount: 0, liveViewers: 0, status: 'loading' });
    render(<Sidebar />);

    expect(screen.queryByLabelText('Close menu')).not.toBeInTheDocument();
    await userEvent.click(screen.getByLabelText('Open menu'));
    expect(screen.getByLabelText('Close menu')).toBeInTheDocument();

    await userEvent.click(screen.getByLabelText('Close menu'));
    await waitFor(() => expect(screen.queryByLabelText('Close menu')).not.toBeInTheDocument());
  });
});
