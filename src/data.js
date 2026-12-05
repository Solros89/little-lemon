import greekSalad from './assets/greek-salad.jpg';
import bruschetta from './assets/bruschetta.jpg';
import lemonDessert from './assets/lemon-dessert.jpg';
// Customer photos from Unsplash: Grace Anne Bobadilla, Toni Koraza, Enes Dogan, Yasin Onus
import sara from './assets/testimonials/sara.jpg';
import jonas from './assets/testimonials/jonas.jpg';
import tilly from './assets/testimonials/tilly.jpg';
import ali from './assets/testimonials/ali.jpg';

export const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/booking', label: 'Reservations', highlight: true },
  { to: '/order-online', label: 'Order Online' },
  { to: '/login', label: 'Login' },
];

export const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: 12.99,
    image: greekSalad,
    alt: 'Greek salad with feta cheese and olives',
    description:
      'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago style feta cheese, garnished with crunchy garlic and rosemary croutons.',
  },
  {
    id: 2,
    name: 'Bruschetta',
    price: 5.99,
    image: bruschetta,
    alt: 'Bruschetta with tomato and basil',
    description:
      'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: 5.0,
    image: lemonDessert,
    alt: 'Lemon dessert',
    description:
      "This comes straight from grandma's recipe book. Every last ingredient has been sourced and is as authentic as can be imagined.",
  },
];

export const testimonials = [
  {
    id: 1, name: 'Sara', rating: 5, photo: sara,
    review: 'Came for the bruschetta, stayed for the lemon dessert. Ask for the table by the window if you can get it.',
  },
  {
    id: 2, name: 'Jonas', rating: 4, photo: jonas,
    review: 'Generous with the feta. It gets loud on Fridays, so book early if you want to talk.',
  },
  {
    id: 3, name: 'Tilly', rating: 5, photo: tilly,
    review: "We were there for my mom's birthday and they brought out a candle without us asking. Small thing, but we noticed.",
  },
  {
    id: 4, name: 'Ali', rating: 4, photo: ali,
    review: 'Short menu, which I like. Everything tasted like someone actually cared.',
  },
];
