import BookingForm from './BookingForm';
import restaurant from '../assets/restaurant.jpg';

function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="page booking" aria-labelledby="booking-title">
      <div className="wrap page-inner">
        <div>
          <hgroup>
            <h1 id="booking-title" className="display">Reserve a Table</h1>
            <p className="subtitle">Little Lemon, Chicago</p>
          </hgroup>
          <p className="lead">
            Choose a date, time, number of guests and occasion. Only available times are shown, so tables are never double-booked.
          </p>
          <BookingForm availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />
        </div>
        <img className="page-img" src={restaurant} alt="The dining room at Little Lemon" loading="lazy" />
      </div>
    </section>
  );
}

export default BookingPage;
