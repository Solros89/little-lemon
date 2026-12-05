import { testimonials } from '../data';

function Stars({ rating }) {
  return (
    <p className="stars" role="img" aria-label={`Rating: ${rating} out of 5`}>
      {'★'.repeat(rating)}
      <span className="off">{'★'.repeat(5 - rating)}</span>
    </p>
  );
}

function CustomersSay() {
  return (
    <section className="testimonials" aria-labelledby="testimonials-title">
      <div className="wrap">
        <h2 id="testimonials-title" className="display">Testimonials</h2>
        <ul className="tgrid">
          {testimonials.map((t) => (
            <li key={t.id}>
              <figure className="tcard">
                <Stars rating={t.rating} />
                <blockquote>
                  <p>{t.review}</p>
                </blockquote>
                <figcaption className="who">
                  {/* Decorative: the name next to it already identifies the person */}
                  <img className="avatar" src={t.photo} alt="" width="56" height="56" loading="lazy" />
                  <cite>{t.name}</cite>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default CustomersSay;
