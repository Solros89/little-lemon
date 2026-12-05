// Mirrors the HTML5 constraints in BookingForm, but with readable error messages.

export const OCCASIONS = ['Birthday', 'Engagement', 'Anniversary'];
export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const MAX_DAYS_AHEAD = 90;
export const NAME_MIN = 2;
export const NAME_MAX = 50;

export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_PATTERN = /^\+?[\d\s\-()]{7,20}$/;

// Used in the hint next to the disabled submit button
export const FIELD_NAMES = {
  date: 'a date',
  time: 'a time',
  guests: 'the number of guests',
  occasion: 'an occasion',
  name: 'your name',
  email: 'your email',
  phone: 'a valid phone number',
};

const pad = (n) => String(n).padStart(2, '0');

// YYYY-MM-DD in local time, the format <input type="date"> uses
export function toDateString(d) {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayString() {
  return toDateString(new Date());
}

export function maxDateString() {
  const d = new Date();
  d.setDate(d.getDate() + MAX_DAYS_AHEAD);
  return toDateString(d);
}

export function validateBooking(values, availableTimes) {
  const { date, time, guests, occasion, name = '', email = '', phone = '' } = values;
  const errors = {};

  if (!date) {
    errors.date = 'Please choose a date.';
  } else if (date < todayString()) {
    errors.date = 'This date has already passed.';
  } else if (date > maxDateString()) {
    errors.date = `You can book up to ${MAX_DAYS_AHEAD} days ahead.`;
  }

  if (availableTimes.length === 0) {
    errors.time = 'Fully booked on this date. Please choose another date.';
  } else if (!time || !availableTimes.includes(time)) {
    errors.time = 'Please choose an available time.';
  }

  const guestsText = String(guests).trim();
  const guestsNumber = Number(guestsText);
  if (guestsText === '') {
    errors.guests = 'Please enter the number of guests.';
  } else if (!Number.isInteger(guestsNumber)) {
    errors.guests = 'Please enter a whole number.';
  } else if (guestsNumber < MIN_GUESTS) {
    errors.guests = `At least ${MIN_GUESTS} guest.`;
  } else if (guestsNumber > MAX_GUESTS) {
    errors.guests = `Maximum ${MAX_GUESTS} guests. Please call us for larger parties.`;
  }

  if (occasion && !OCCASIONS.includes(occasion)) {
    errors.occasion = 'Please choose an occasion from the list.';
  }

  const trimmedName = name.trim();
  if (trimmedName === '') {
    errors.name = 'Please enter your name.';
  } else if (trimmedName.length < NAME_MIN) {
    errors.name = `Name must be at least ${NAME_MIN} characters.`;
  } else if (trimmedName.length > NAME_MAX) {
    errors.name = `Name can be at most ${NAME_MAX} characters.`;
  }

  const trimmedEmail = email.trim();
  if (trimmedEmail === '') {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address, e.g. name@example.com.';
  }

  // Optional, but must be valid if filled in
  if (phone.trim() !== '' && !PHONE_PATTERN.test(phone.trim())) {
    errors.phone = 'Please enter a valid phone number, e.g. (312) 555-0123.';
  }

  return errors;
}
