import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Main, { initializeTimes, updateTimes } from './Main';
import { fetchAPI } from '../api';

function renderBookingPage() {
  render(
    <MemoryRouter initialEntries={['/booking']}>
      <Main />
    </MemoryRouter>
  );
}

describe('Booking flow (Main + BookingForm + API)', () => {
  test('submits a valid form and shows the confirmation page', () => {
    renderBookingPage();
    expect(screen.getByRole('heading', { level: 1, name: 'Reserve a Table' })).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/^number of guests/i), { target: { value: '3' } });
    fireEvent.change(screen.getByLabelText(/^name/i), { target: { value: 'Tilly' } });
    fireEvent.change(screen.getByLabelText(/^email/i), { target: { value: 'tilly@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));

    expect(screen.getByRole('heading', { level: 1, name: /reservation is confirmed/i })).toBeInTheDocument();
    expect(screen.getByText('3 guests')).toBeInTheDocument();
    expect(screen.getByText('tilly@example.com')).toBeInTheDocument();
  });

  test('stays on the booking page when the form is invalid', () => {
    renderBookingPage();

    fireEvent.change(screen.getByLabelText(/^number of guests/i), { target: { value: '0' } });
    fireEvent.click(screen.getByRole('button', { name: /reserve a table/i }));

    expect(screen.getByRole('heading', { level: 1, name: 'Reserve a Table' })).toBeInTheDocument();
    expect(screen.queryByText(/reservation is confirmed/i)).not.toBeInTheDocument();
  });
});

describe('initializeTimes', () => {
  test("returns a non-empty list of today's available times", () => {
    const times = initializeTimes();

    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
    expect(times).toEqual(fetchAPI(new Date()));
  });

  test('returns times in HH:MM format', () => {
    initializeTimes().forEach((time) => expect(time).toMatch(/^\d{2}:\d{2}$/));
  });
});

describe('updateTimes', () => {
  test('returns the available times for the date in the action', () => {
    const date = new Date('2026-11-16T00:00');
    const times = updateTimes([], { type: 'UPDATE_TIMES', date });

    expect(times.length).toBeGreaterThan(0);
    expect(times).toEqual(fetchAPI(date));
  });

  test('can return different times for different dates', () => {
    const first = updateTimes([], { type: 'UPDATE_TIMES', date: new Date('2026-11-13T00:00') });
    const second = updateTimes([], { type: 'UPDATE_TIMES', date: new Date('2026-11-16T00:00') });

    expect(first).not.toEqual(second);
  });

  test('returns the current state for an unknown action', () => {
    const state = ['17:00', '18:00'];
    expect(updateTimes(state, { type: 'UNKNOWN' })).toBe(state);
  });
});
