import { Link } from 'react-router-dom';
import { specials } from '../data';
import basket from '../assets/basket.svg';

function SpecialCard({ dish }) {
  return (
    <article className="card">
      <img src={dish.image} alt={dish.alt} width="384" height="220" loading="lazy" />
      <div className="card-body">
        <div className="card-row">
          <h3 className="card-title">
            <Link to="/menu">{dish.name}</Link>
          </h3>
          <data className="highlight price" value={dish.price}>
            ${dish.price.toFixed(2)}
          </data>
        </div>
        <p>{dish.description}</p>
        {/* Unique name: three identical "Order a delivery" links would be ambiguous */}
        <Link className="order" to="/order-online" aria-label={`Order ${dish.name} for delivery`}>
          Order a delivery <img src={basket} alt="" width="20" height="20" />
        </Link>
      </div>
    </article>
  );
}

function Specials() {
  return (
    <section className="specials" aria-labelledby="specials-title">
      <div className="wrap">
        <div className="specials-head">
          <h2 id="specials-title" className="display">This week's specials!</h2>
          <Link to="/menu" className="btn">Online Menu</Link>
        </div>
        <div className="scroller" tabIndex="0" role="region" aria-label="Specials, scroll horizontally">
          {specials.map((dish) => (
            <SpecialCard key={dish.id} dish={dish} />
          ))}
        </div>
        <p className="scroll-hint" aria-hidden="true">Scroll sideways for more dishes →</p>
      </div>
    </section>
  );
}

export default Specials;
