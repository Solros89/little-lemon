import { Link } from 'react-router-dom';
import heroFood from '../assets/hero-food.jpg';

function CallToAction() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-text">
          <hgroup>
            <h1 id="hero-title" className="display">Little Lemon</h1>
            <p className="subtitle">Chicago</p>
          </hgroup>
          <p className="lead">
            We are a family owned Mediterranean restaurant, focused on traditional recipes served with a modern twist.
          </p>
          <div className="hero-actions">
            <Link to="/booking" className="btn">Reserve a Table</Link>
            <p className="hero-note">Open daily from 11 am</p>
          </div>
        </div>
        <div className="hero-media">
          <img
            className="hero-img"
            src={heroFood}
            alt="Chef serving a plate of bruschetta"
            width="380"
            height="440"
          />
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
