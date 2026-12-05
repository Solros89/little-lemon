import { useEffect, useState } from 'react';
import TimePicker from './TimePicker';
import GuestStepper from './GuestStepper';
import {
  OCCASIONS,
  MIN_GUESTS,
  MAX_GUESTS,
  NAME_MIN,
  NAME_MAX,
  FIELD_NAMES,
  todayString,
  maxDateString,
  validateBooking,
} from '../validation';

function BookingForm({ availableTimes, dispatch, submitForm }) {
  const today = todayString();
  const maxDate = maxDateString();

  const [values, setValues] = useState({
    date: today,
    time: availableTimes[0] ?? '',
    guests: '2',
    occasion: '',
    name: '',
    email: '',
    phone: '',
  });
  // Only show an error after the user has interacted with the field
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const errors = validateBooking(values, availableTimes);
  const isValid = Object.keys(errors).length === 0;

  // A new date can make the selected time unavailable
  useEffect(() => {
    if (!availableTimes.includes(values.time)) {
      setValues((v) => ({ ...v, time: availableTimes[0] ?? '' }));
    }
  }, [availableTimes, values.time]);

  function update(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    setTouched((t) => ({ ...t, [name]: true }));
    setSubmitError('');
  }

  function handleChange(e) {
    const { name, value } = e.target;
    update(name, value);

    if (name === 'date' && value) {
      // Parse as local time; new Date('2026-12-05') would be UTC midnight
      dispatch({ type: 'UPDATE_TIMES', date: new Date(`${value}T00:00`) });
    }
  }

  function handleBlur(e) {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
  }

  function stepGuests(step) {
    const current = Number(values.guests);
    const start = Number.isInteger(current) ? current : MIN_GUESTS;
    update('guests', String(Math.min(MAX_GUESTS, Math.max(MIN_GUESTS, start + step))));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(Object.fromEntries(Object.keys(FIELD_NAMES).map((k) => [k, true])));
    if (!isValid || submitting) return;

    setSubmitting(true);
    const ok = submitForm({
      ...values,
      guests: Number(values.guests),
      name: values.name.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
    });
    if (ok === false) {
      setSubmitting(false);
      setSubmitError("We couldn't complete your reservation. Please try again or call us at (312) 555-0123.");
    }
  }

  const showError = (name) => touched[name] && errors[name];
  const fieldProps = (name, hintId) => {
    const describedBy = [hintId, showError(name) && `${name}-error`].filter(Boolean).join(' ');
    return {
      'aria-invalid': showError(name) ? 'true' : 'false',
      'aria-describedby': describedBy || undefined,
    };
  };
  const errorFor = (name) =>
    showError(name) ? <p id={`${name}-error`} className="error" role="alert">{errors[name]}</p> : null;

  const missing = Object.keys(errors).map((k) => FIELD_NAMES[k]);
  const missingText = missing.length > 1 ? `${missing.slice(0, -1).join(', ')} and ${missing.at(-1)}` : missing[0];

  return (
    <form className="booking-form" onSubmit={handleSubmit} aria-label="Table reservation">
      <fieldset className="group">
        <legend className="section-title">Your table</legend>

        <div className="field">
          <label htmlFor="res-date">Date <span aria-hidden="true">*</span></label>
          <input
            type="date"
            id="res-date"
            name="date"
            value={values.date}
            min={today}
            max={maxDate}
            required
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps('date')}
          />
          {errorFor('date')}
        </div>

        <TimePicker
          times={availableTimes}
          value={values.time}
          onChange={handleChange}
          error={availableTimes.length === 0 ? errors.time : showError('time')}
        />

        <GuestStepper
          value={values.guests}
          min={MIN_GUESTS}
          max={MAX_GUESTS}
          onChange={handleChange}
          onBlur={handleBlur}
          onStep={stepGuests}
          inputProps={fieldProps('guests', 'guests-hint')}
          error={errorFor('guests')}
        />

        <div className="field">
          <label htmlFor="occasion">Occasion</label>
          <select
            id="occasion"
            name="occasion"
            value={values.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps('occasion')}
          >
            <option value="">No special occasion</option>
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
          {errorFor('occasion')}
        </div>
      </fieldset>

      <fieldset className="group">
        <legend className="section-title">Your details</legend>

        <div className="field">
          <label htmlFor="name">Name <span aria-hidden="true">*</span></label>
          <input
            type="text"
            id="name"
            name="name"
            autoComplete="name"
            minLength={NAME_MIN}
            maxLength={NAME_MAX}
            value={values.name}
            required
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps('name')}
          />
          {errorFor('name')}
        </div>

        <div className="field">
          <label htmlFor="email">Email <span aria-hidden="true">*</span></label>
          <input
            type="email"
            id="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            value={values.email}
            required
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps('email', 'email-hint')}
          />
          <p id="email-hint" className="hint">We'll send your reservation confirmation here.</p>
          {errorFor('email')}
        </div>

        <div className="field">
          <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
          <input
            type="tel"
            id="phone"
            name="phone"
            autoComplete="tel"
            inputMode="tel"
            pattern="\+?[\d\s\-\(\)]{7,20}"
            value={values.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            {...fieldProps('phone', 'phone-hint')}
          />
          <p id="phone-hint" className="hint">So we can reach you if anything changes.</p>
          {errorFor('phone')}
        </div>
      </fieldset>

      <p className="required-note"><span aria-hidden="true">*</span> Required field</p>

      {submitError && <p className="error submit-error" role="alert">{submitError}</p>}

      <div className="submit-row">
        <button
          type="submit"
          className="btn"
          disabled={!isValid || submitting}
          aria-describedby={isValid ? undefined : 'submit-hint'}
        >
          {submitting ? 'Reserving…' : 'Reserve a Table'}
        </button>
        {!isValid && <p id="submit-hint" className="hint">Please enter {missingText} to reserve.</p>}
      </div>
    </form>
  );
}

export default BookingForm;
