import { useEffect, useReducer, useRef } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { fetchAPI, submitAPI } from '../api';
import HomePage from './HomePage';
import BookingPage from './BookingPage';
import ConfirmedBooking from './ConfirmedBooking';
import Chicago from './Chicago';
import PlaceholderPage from './PlaceholderPage';

export function initializeTimes() {
  return fetchAPI(new Date());
}

export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.date);
    default:
      return state;
  }
}

const pageTitles = {
  '/': 'Little Lemon – Mediterranean Restaurant in Chicago',
  '/about': 'About | Little Lemon',
  '/menu': 'Menu | Little Lemon',
  '/booking': 'Reserve a Table | Little Lemon',
  '/confirmed': 'Reservation Confirmed | Little Lemon',
  '/order-online': 'Order Online | Little Lemon',
  '/login': 'Login | Little Lemon',
};

function Main() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isFirstRender = useRef(true);

  // In a SPA the browser doesn't announce route changes, so update the title
  // and move focus to the new h1 (skipped on first load).
  useEffect(() => {
    document.title = pageTitles[pathname] ?? 'Page Not Found | Little Lemon';
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const heading = document.querySelector('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus();
    }
  }, [pathname]);

  // Returns false on failure so the form can show an error
  function submitForm(formData) {
    const ok = submitAPI(formData);
    if (ok) {
      navigate('/confirmed', { state: formData });
    }
    return Boolean(ok);
  }

  return (
    <main id="main-content">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<Chicago headingLevel="h1" />} />
        <Route path="/menu" element={<PlaceholderPage title="Menu" />} />
        <Route
          path="/booking"
          element={<BookingPage availableTimes={availableTimes} dispatch={dispatch} submitForm={submitForm} />}
        />
        <Route path="/confirmed" element={<ConfirmedBooking />} />
        <Route path="/order-online" element={<PlaceholderPage title="Order Online" />} />
        <Route path="/login" element={<PlaceholderPage title="Login" />} />
        <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
      </Routes>
    </main>
  );
}

export default Main;
