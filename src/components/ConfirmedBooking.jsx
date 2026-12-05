import { Link, useLocation } from 'react-router-dom';

// "2026-11-16" → "Monday, November 16, 2026"
export function formatDate(dateString) {
  return new Date(`${dateString}T00:00`).toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

// .ics works in Google Calendar, Apple Calendar and Outlook
export function createCalendarFile({ date, time, guests }) {
  const start = `${date.replaceAll('-', '')}T${time.replace(':', '')}00`;
  const [h, m] = time.split(':').map(Number);
  const end = `${date.replaceAll('-', '')}T${String((h + 2) % 24).padStart(2, '0')}${String(m).padStart(2, '0')}00`;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Little Lemon//Reservation//EN',
    'BEGIN:VEVENT',
    `UID:${start}-${guests}@littlelemon.example`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:Table at Little Lemon (${guests} ${guests === 1 ? 'guest' : 'guests'})`,
    'LOCATION:Little Lemon, Chicago',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

function ConfirmedBooking() {
  const booking = useLocation().state;

  if (!booking) {
    return (
      <section className="page confirmed" aria-labelledby="confirmed-title">
        <div className="wrap">
          <h1 id="confirmed-title" className="display">No reservation found</h1>
          <p className="lead">There is no reservation to show. Would you like to book a table?</p>
          <Link to="/booking" className="btn">Reserve a Table</Link>
        </div>
      </section>
    );
  }

  const guestsText = `${booking.guests} ${booking.guests === 1 ? 'guest' : 'guests'}`;

  return (
    <section className="page confirmed" aria-labelledby="confirmed-title">
      <div className="wrap confirmed-inner">
        <h1 id="confirmed-title" className="display">Your reservation is confirmed!</h1>
        <p className="lead">
          Thank you, {booking.name}! We look forward to seeing you. A confirmation will be sent to{' '}
          <strong>{booking.email}</strong>.
        </p>

        <dl className="summary">
          <div><dt>Date</dt><dd><time dateTime={booking.date}>{formatDate(booking.date)}</time></dd></div>
          <div><dt>Time</dt><dd><time dateTime={booking.time}>{booking.time}</time></dd></div>
          <div><dt>Guests</dt><dd>{guestsText}</dd></div>
          {booking.occasion && <div><dt>Occasion</dt><dd>{booking.occasion}</dd></div>}
          {booking.phone && <div><dt>Phone</dt><dd>{booking.phone}</dd></div>}
        </dl>

        <div className="actions">
          <a className="btn" href={createCalendarFile(booking)} download="little-lemon-reservation.ics">
            Add to calendar
          </a>
          <Link to="/" className="btn btn-secondary">Back to home</Link>
        </div>

        <p className="hint-text">
          Need to change or cancel? Call us at <a href="tel:+13125550123">(312) 555-0123</a>.
        </p>
      </div>
    </section>
  );
}

export default ConfirmedBooking;
