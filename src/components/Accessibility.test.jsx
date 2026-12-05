import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import BookingForm from './BookingForm';

function renderApp(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

function renderForm() {
  render(<BookingForm availableTimes={['17:00']} dispatch={vi.fn()} submitForm={vi.fn()} />);
}

describe('Form labels', () => {
  const fields = [
    ['Date', 'res-date'],
    ['Number of guests', 'guests'],
    ['Occasion', 'occasion'],
    ['Name', 'name'],
    ['Email', 'email'],
    ['Phone', 'phone'],
  ];

  test.each(fields)('"%s" label has for="%s" matching the input id', (text, id) => {
    renderForm();
    const label = screen.getByText(new RegExp(`^${text}`), { selector: 'label' });

    expect(label).toHaveAttribute('for', id);
    expect(document.getElementById(id)).toBe(screen.getByLabelText(new RegExp(`^${text}`, 'i')));
  });

  test.each(fields)('the field behind "%s" can receive focus', (text, id) => {
    renderForm();
    const label = screen.getByText(new RegExp(`^${text}`), { selector: 'label' });

    // jsdom doesn't move focus on label clicks, so focus the target directly
    document.getElementById(label.getAttribute('for')).focus();
    expect(document.getElementById(id)).toHaveFocus();
  });
});

describe('ARIA', () => {
  test('menu button has aria-label, aria-expanded and aria-controls', () => {
    renderApp();
    const button = screen.getByRole('button', { name: 'Open menu' });

    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', 'nav-links');

    fireEvent.click(button);
    expect(screen.getByRole('button', { name: 'Close menu' })).toHaveAttribute('aria-expanded', 'true');
  });

  test('Escape closes the menu and returns focus to the button', () => {
    renderApp();
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    fireEvent.keyDown(document, { key: 'Escape' });

    const button = screen.getByRole('button', { name: 'Open menu' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveFocus();
  });

  test('the active page has aria-current="page"', () => {
    renderApp('/booking');
    const nav = screen.getByRole('navigation', { name: 'Main menu' });

    expect(nav.querySelector('[aria-current="page"]')).toHaveTextContent('Reservations');
  });

  test('order links have unique accessible names', () => {
    renderApp();

    expect(screen.getByRole('link', { name: 'Order Greek Salad for delivery' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Order Bruschetta for delivery' })).toBeInTheDocument();
  });

  test('star ratings are announced as text', () => {
    renderApp();
    expect(screen.getAllByRole('img', { name: /rating: \d out of 5/i })).toHaveLength(4);
  });

  test('has banner, main menu, main and contentinfo landmarks', () => {
    renderApp();

    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main menu' })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
  });
});

describe('Route changes', () => {
  test('update the page title and focus the new h1', () => {
    renderApp();
    fireEvent.click(screen.getByRole('link', { name: 'Reserve a Table' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Reserve a Table' })).toHaveFocus();
    expect(document.title).toBe('Reserve a Table | Little Lemon');
  });

  test('every page has exactly one h1', () => {
    ['/', '/about', '/booking', '/menu'].forEach((path) => {
      const { unmount } = renderApp(path);
      expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
      unmount();
    });
  });
});
