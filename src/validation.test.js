import { validateBooking, todayString, maxDateString } from './validation';

const times = ['17:00', '18:00'];
const valid = {
  date: todayString(),
  time: '17:00',
  guests: '2',
  occasion: '',
  name: 'Tilly',
  email: 'tilly@example.com',
  phone: '',
};

describe('validateBooking', () => {
  test('returns no errors for valid values', () => {
    expect(validateBooking(valid, times)).toEqual({});
  });

  describe('date', () => {
    test('accepts today and the last bookable day', () => {
      expect(validateBooking(valid, times).date).toBeUndefined();
      expect(validateBooking({ ...valid, date: maxDateString() }, times).date).toBeUndefined();
    });
    test('rejects a missing date', () => {
      expect(validateBooking({ ...valid, date: '' }, times).date).toBe('Please choose a date.');
    });
    test('rejects a past date', () => {
      expect(validateBooking({ ...valid, date: '2000-01-01' }, times).date).toMatch(/already passed/);
    });
    test('rejects a date too far ahead', () => {
      expect(validateBooking({ ...valid, date: '2999-01-01' }, times).date).toMatch(/up to 90 days/);
    });
  });

  describe('time', () => {
    test('accepts an available time', () => {
      expect(validateBooking({ ...valid, time: '18:00' }, times).time).toBeUndefined();
    });
    test('rejects a time that is not available', () => {
      expect(validateBooking({ ...valid, time: '23:00' }, times).time).toBe('Please choose an available time.');
    });
    test('reports a fully booked date', () => {
      expect(validateBooking(valid, []).time).toMatch(/fully booked/i);
    });
  });

  describe('guests', () => {
    test.each(['1', '10'])('accepts the boundary value %s', (guests) => {
      expect(validateBooking({ ...valid, guests }, times).guests).toBeUndefined();
    });
    test.each([
      ['', 'Please enter the number of guests.'],
      ['0', 'At least 1 guest.'],
      ['-3', 'At least 1 guest.'],
      ['2.5', 'Please enter a whole number.'],
      ['11', 'Maximum 10 guests. Please call us for larger parties.'],
    ])('rejects "%s"', (guests, message) => {
      expect(validateBooking({ ...valid, guests }, times).guests).toBe(message);
    });
  });

  describe('occasion', () => {
    test('is optional and accepts a listed occasion', () => {
      expect(validateBooking({ ...valid, occasion: '' }, times).occasion).toBeUndefined();
      expect(validateBooking({ ...valid, occasion: 'Birthday' }, times).occasion).toBeUndefined();
    });
    test('rejects an unknown occasion', () => {
      expect(validateBooking({ ...valid, occasion: 'Wedding' }, times).occasion).toBeDefined();
    });
  });

  describe('name', () => {
    test('accepts two characters and ignores surrounding spaces', () => {
      expect(validateBooking({ ...valid, name: 'Al' }, times).name).toBeUndefined();
      expect(validateBooking({ ...valid, name: '  Mario  ' }, times).name).toBeUndefined();
    });
    test.each([
      ['', 'Please enter your name.'],
      ['   ', 'Please enter your name.'],
      ['A', 'Name must be at least 2 characters.'],
      ['x'.repeat(51), 'Name can be at most 50 characters.'],
    ])('rejects "%s"', (name, message) => {
      expect(validateBooking({ ...valid, name }, times).name).toBe(message);
    });
  });

  describe('email', () => {
    test.each(['a@b.se', 'tilly.t+lemon@example.com'])('accepts %s', (email) => {
      expect(validateBooking({ ...valid, email }, times).email).toBeUndefined();
    });
    test('rejects a missing email', () => {
      expect(validateBooking({ ...valid, email: '' }, times).email).toBe('Please enter your email address.');
    });
    test.each(['tilly', 'tilly@', 'tilly@example', 'til ly@example.com'])('rejects %s', (email) => {
      expect(validateBooking({ ...valid, email }, times).email).toMatch(/valid email address/);
    });
  });

  describe('phone', () => {
    test.each(['', '070-123 45 67', '+46701234567', '(312) 555-0123'])('accepts "%s"', (phone) => {
      expect(validateBooking({ ...valid, phone }, times).phone).toBeUndefined();
    });
    test.each(['123', 'call me', '070/1234567'])('rejects "%s"', (phone) => {
      expect(validateBooking({ ...valid, phone }, times).phone).toMatch(/valid phone number/);
    });
  });
});
