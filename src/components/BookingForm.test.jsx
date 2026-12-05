import { render, screen, fireEvent } from '@testing-library/react';
import BookingForm from './BookingForm';
import { todayString, maxDateString } from '../validation';

const times = ['17:00', '18:00', '19:30'];

function setup({ availableTimes = times, submitResult = true } = {}) {
  const dispatch = vi.fn();
  const submitForm = vi.fn(() => submitResult);
  render(<BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />);
  return {
    dispatch,
    submitForm,
    date: screen.getByLabelText(/^date/i),
    guests: screen.getByLabelText(/^number of guests/i),
    occasion: screen.getByLabelText('Occasion'),
    name: screen.getByLabelText(/^name/i),
    email: screen.getByLabelText(/^email/i),
    phone: screen.getByLabelText(/^phone/i),
    button: screen.getByRole('button', { name: /^reserve a table$/i }),
  };
}

function fillContact({ name, email }) {
  fireEvent.change(name, { target: { value: 'Tilly' } });
  fireEvent.change(email, { target: { value: 'tilly@example.com' } });
}

describe('HTML5 attributes', () => {
  test('Date: type="date", required, min = today, max = today + 90 days', () => {
    const { date } = setup();
    expect(date).toHaveAttribute('type', 'date');
    expect(date).toBeRequired();
    expect(date).toHaveAttribute('min', todayString());
    expect(date).toHaveAttribute('max', maxDateString());
  });

  test('Time: one required radio per available time, in a labelled group', () => {
    setup();
    const radios = screen.getAllByRole('radio');

    expect(screen.getByRole('group', { name: /^time/i })).toBeInTheDocument();
    expect(radios.map((r) => r.value)).toEqual(times);
    radios.forEach((r) => expect(r).toHaveAttribute('name', 'time'));
    expect(radios[0]).toBeRequired();
  });

  test('Guests: type="number", required, min="1", max="10", step="1"', () => {
    const { guests } = setup();
    expect(guests).toHaveAttribute('type', 'number');
    expect(guests).toBeRequired();
    expect(guests).toHaveAttribute('min', '1');
    expect(guests).toHaveAttribute('max', '10');
    expect(guests).toHaveAttribute('step', '1');
  });

  test('Occasion: optional <select> with fixed options', () => {
    const { occasion } = setup();
    expect(occasion.tagName).toBe('SELECT');
    expect(occasion).not.toBeRequired();
    expect([...occasion.options].map((o) => o.value)).toEqual(['', 'Birthday', 'Engagement', 'Anniversary']);
  });

  test('Name: type="text", required, minLength 2, maxLength 50, autocomplete="name"', () => {
    const { name } = setup();
    expect(name).toHaveAttribute('type', 'text');
    expect(name).toBeRequired();
    expect(name).toHaveAttribute('minLength', '2');
    expect(name).toHaveAttribute('maxLength', '50');
    expect(name).toHaveAttribute('autocomplete', 'name');
  });

  test('Email: type="email", required, autocomplete="email"', () => {
    const { email } = setup();
    expect(email).toHaveAttribute('type', 'email');
    expect(email).toBeRequired();
    expect(email).toHaveAttribute('autocomplete', 'email');
  });

  test('Phone: type="tel", optional, with pattern and autocomplete="tel"', () => {
    const { phone } = setup();
    expect(phone).toHaveAttribute('type', 'tel');
    expect(phone).not.toBeRequired();
    expect(phone).toHaveAttribute('pattern');
    expect(phone).toHaveAttribute('autocomplete', 'tel');
  });

  test('Submit button: type="submit", named by its visible text', () => {
    const { button } = setup();
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).not.toHaveAttribute('aria-label');
  });
});

describe('Date', () => {
  test('valid: today shows no error', () => {
    const { date } = setup();
    fireEvent.change(date, { target: { value: todayString() } });
    expect(date).toHaveAttribute('aria-invalid', 'false');
  });

  test('invalid: a past date shows an error', () => {
    const { date } = setup();
    fireEvent.change(date, { target: { value: '2000-01-01' } });
    expect(date).toHaveAttribute('aria-invalid', 'true');
    expect(date).toHaveAttribute('aria-describedby', 'date-error');
    expect(screen.getByRole('alert')).toHaveTextContent('This date has already passed.');
  });

  test('a new date fetches available times via dispatch', () => {
    const { date, dispatch } = setup();
    fireEvent.change(date, { target: { value: '2030-05-20' } });
    expect(dispatch).toHaveBeenCalledWith({ type: 'UPDATE_TIMES', date: new Date('2030-05-20T00:00') });
  });
});

describe('Time', () => {
  test('the first available time is preselected', () => {
    setup();
    expect(screen.getByRole('radio', { name: '17:00' })).toBeChecked();
  });

  test('valid: clicking another time selects it', () => {
    setup();
    fireEvent.click(screen.getByRole('radio', { name: '19:30' }));
    expect(screen.getByRole('radio', { name: '19:30' })).toBeChecked();
    expect(screen.getByRole('radio', { name: '17:00' })).not.toBeChecked();
  });

  test('invalid: no available times shows a message and disables submit', () => {
    const { button } = setup({ availableTimes: [] });
    expect(screen.queryAllByRole('radio')).toHaveLength(0);
    expect(screen.getByRole('alert')).toHaveTextContent(/fully booked/i);
    expect(button).toBeDisabled();
  });
});

describe('Guests', () => {
  test('+ and − change the count', () => {
    const { guests } = setup();
    fireEvent.click(screen.getByRole('button', { name: 'More guests' }));
    expect(guests).toHaveValue(3);
    fireEvent.click(screen.getByRole('button', { name: 'Fewer guests' }));
    fireEvent.click(screen.getByRole('button', { name: 'Fewer guests' }));
    expect(guests).toHaveValue(1);
  });

  test('− is disabled at 1 and + at 10', () => {
    const { guests } = setup();
    fireEvent.change(guests, { target: { value: '1' } });
    expect(screen.getByRole('button', { name: 'Fewer guests' })).toBeDisabled();
    fireEvent.change(guests, { target: { value: '10' } });
    expect(screen.getByRole('button', { name: 'More guests' })).toBeDisabled();
  });

  test.each(['1', '4', '10'])('valid: %s guests', (value) => {
    const { guests } = setup();
    fireEvent.change(guests, { target: { value } });
    expect(guests).toHaveAttribute('aria-invalid', 'false');
  });

  test.each([
    ['', 'Please enter the number of guests.'],
    ['0', 'At least 1 guest.'],
    ['11', 'Maximum 10 guests. Please call us for larger parties.'],
    ['2.5', 'Please enter a whole number.'],
  ])('invalid: "%s" shows "%s"', (value, message) => {
    const { guests } = setup();
    fireEvent.change(guests, { target: { value } });
    expect(guests).toHaveAttribute('aria-invalid', 'true');
    expect(guests.getAttribute('aria-describedby')).toContain('guests-error');
    expect(screen.getByRole('alert')).toHaveTextContent(message);
  });
});

describe('Occasion', () => {
  test('valid: no selection (optional) or a listed occasion', () => {
    const { occasion } = setup();
    expect(occasion).toHaveAttribute('aria-invalid', 'false');
    fireEvent.change(occasion, { target: { value: 'Anniversary' } });
    expect(occasion).toHaveValue('Anniversary');
  });
});

describe('Contact details', () => {
  test('valid: name and email show no errors', () => {
    const { name, email } = setup();
    fillContact({ name, email });
    expect(name).toHaveAttribute('aria-invalid', 'false');
    expect(email).toHaveAttribute('aria-invalid', 'false');
  });

  test('invalid: a name that is too short', () => {
    const { name } = setup();
    fireEvent.change(name, { target: { value: 'T' } });
    expect(name).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent('Name must be at least 2 characters.');
  });

  test('invalid: email errors appear once the field has been left', () => {
    const { email } = setup();
    fireEvent.blur(email);
    expect(screen.getByRole('alert')).toHaveTextContent('Please enter your email address.');
    fireEvent.change(email, { target: { value: 'tilly@' } });
    expect(screen.getByRole('alert')).toHaveTextContent(/valid email address/);
  });

  test('phone: empty is valid, a bad number is not', () => {
    const { phone } = setup();
    expect(phone).toHaveAttribute('aria-invalid', 'false');
    fireEvent.change(phone, { target: { value: '123' } });
    expect(phone).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('alert')).toHaveTextContent(/valid phone number/);
  });
});

describe('Submitting', () => {
  test('the disabled button explains what is missing', () => {
    const { button } = setup();
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-describedby', 'submit-hint');
    expect(screen.getByText('Please enter your name and your email to reserve.')).toBeInTheDocument();
  });

  test('valid form: calls submitForm with the form data and shows "Reserving…"', () => {
    const { name, email, phone, occasion, guests, button, submitForm } = setup();
    fillContact({ name, email });
    fireEvent.change(phone, { target: { value: '070-123 45 67' } });
    fireEvent.click(screen.getByRole('radio', { name: '18:00' }));
    fireEvent.change(guests, { target: { value: '4' } });
    fireEvent.change(occasion, { target: { value: 'Birthday' } });

    expect(button).toBeEnabled();
    fireEvent.click(button);

    expect(submitForm).toHaveBeenCalledWith({
      date: todayString(),
      time: '18:00',
      guests: 4,
      occasion: 'Birthday',
      name: 'Tilly',
      email: 'tilly@example.com',
      phone: '070-123 45 67',
    });
    expect(screen.getByRole('button', { name: 'Reserving…' })).toBeDisabled();
  });

  test('a double click only submits once', () => {
    const { name, email, button, submitForm } = setup();
    fillContact({ name, email });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(submitForm).toHaveBeenCalledTimes(1);
  });

  test('invalid form: submitForm is not called', () => {
    const { name, email, guests, submitForm } = setup();
    fillContact({ name, email });
    fireEvent.change(guests, { target: { value: '0' } });
    fireEvent.submit(guests.closest('form'));
    expect(submitForm).not.toHaveBeenCalled();
  });

  test('if the API returns false, an error is shown and the button works again', () => {
    const { name, email, button } = setup({ submitResult: false });
    fillContact({ name, email });
    fireEvent.click(button);

    expect(screen.getByRole('alert')).toHaveTextContent(/couldn't complete/);
    expect(screen.getByRole('button', { name: 'Reserve a Table' })).toBeEnabled();
  });
});
