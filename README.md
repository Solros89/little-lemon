# Little Lemon

This is my capstone project for the Meta Front-End Developer course on Coursera. It's a website for Little Lemon, a family owned Mediterranean restaurant in Chicago, and the main part is the "Reserve a Table" flow.

## How to run it

```
npm install
npm run dev
```

`npm start` works too. Then open the address Vite prints in the terminal (usually http://localhost:5173).

Other commands:

```
npm test          # run the unit tests
npm run coverage  # tests + coverage report
npm run build     # production build
```

## What's in it

The home page is split into the same components I used in my Figma wireframe: `Nav`, `CallToAction`, `Specials`, `CustomersSay`, `Chicago` and `Footer`. Routing is done with React Router, and all routes live in `Main`.

The booking page is where most of the work went:

- Available times come from the booking API. `Main` keeps them in a `useReducer`, `initializeTimes` loads today's times and `updateTimes` loads new ones when you pick another date.
- The form uses HTML5 validation (`required`, `min`, `max`, `type="email"` and so on) plus my own `validateBooking()` in `src/validation.js` for clearer error messages.
- The submit button stays disabled until everything is valid, and a short hint next to it tells you what's missing.
- When `submitAPI` returns true you land on the confirmation page with a summary of the booking.

## Tests

I used Vitest and React Testing Library. Vitest works with Vite out of the box and has the same API as Jest (`describe`, `test`, `expect`), so the tests look the same as they would with Jest.

The tests cover `initializeTimes`, `updateTimes`, the validation rules (valid and invalid values for each field), the HTML5 attributes on every input, the full booking flow, and some accessibility checks like labels and focus.

## Decisions I made along the way

**Vite instead of create-react-app.** Create React App isn't maintained anymore, and Vite was quicker to set up.

**The booking API.** I added the `<script>` tag from the instructions to `index.html`, but GitHub serves that file as `text/plain` and the browser refuses to run it. So `src/api.js` has a copy of the same functions that's used when `window.fetchAPI` doesn't exist.

**Times as buttons instead of a dropdown.** You can see all the free times at once and pick one with a single tap, which felt a lot better on a phone.

**No `aria-label="On Click"` on the submit button.** An aria-label replaces the visible text for screen readers, so they would read "On Click" instead of "Reserve a Table". The button uses its visible text as its name (WCAG 2.5.3). I used `aria-label` where it actually helps: the menu button, the three "Order a delivery" links and the star ratings.

**Extra fields.** I added name, email and an optional phone number, since the restaurant needs to know who the booking is for.

**Accessibility in general.** Semantic landmarks, one `h1` per page, focus moves to the new heading when you change page, every input has a label, errors are linked with `aria-describedby`, and animations are turned off if you've asked for reduced motion.

## Credits

- Food photos and logo: assets from the course
- Customer photos: Unsplash (Grace Anne Bobadilla, Toni Koraza, Enes Dogan, Yasin Onus)
- Fonts: Markazi Text and Karla from Google Fonts
