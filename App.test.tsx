import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import App from './App';

describe('Open Quartz landing', () => {
  it('renders the premium stone offer and product categories', () => {
    render(<App />);

    expect(screen.getByRole('main')).toHaveClass('site-luxury');
    expect(screen.getByText('Open Quartz')).toBeInTheDocument();
    expect(screen.getByLabelText('Эмблема Open Quartz')).toBeInTheDocument();
    expect(screen.queryByAltText('Open Quartz logo on marble')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /Изделия из\s+натурального\s+камня и кварца/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /заказать показ материалов/i })).toHaveAttribute(
      'href',
      expect.stringContaining('whatsapp.com'),
    );
    expect(screen.getByText('Столешницы')).toBeInTheDocument();
    expect(screen.getByText('Подоконники')).toBeInTheDocument();
    expect(screen.getByText('Камины')).toBeInTheDocument();
  });

  it('renders a top bar discussion CTA next to the phone action', () => {
    render(<App />);

    const header = screen.getByRole('banner');
    const topbarDiscussionLink = within(header).getByRole('link', {
      name: /^обсудить проект$/i,
    });

    expect(topbarDiscussionLink).toHaveAttribute('href', '#контакты');
  });

  it('submits the contact form to the lead API', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({ lead: { id: 1 } }),
    });
    vi.stubGlobal('fetch', fetchMock);

    render(<App />);

    await userEvent.type(screen.getByLabelText(/имя/i), 'Анна');
    await userEvent.type(screen.getByLabelText(/телефон/i), '+7 900 000-00-00');
    await userEvent.type(screen.getByLabelText(/что нужно сделать/i), 'Нужна столешница на кухню');
    await userEvent.click(screen.getByRole('button', { name: /отправить заявку/i }));

    expect(fetchMock).toHaveBeenCalledWith(
      '/api/leads',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      }),
    );
    expect(await screen.findByText(/заявка отправлена/i)).toBeInTheDocument();
  });
});
