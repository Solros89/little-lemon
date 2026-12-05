import { Link } from 'react-router-dom';

function PlaceholderPage({ title }) {
  return (
    <section className="page" aria-labelledby="page-title">
      <div className="wrap">
        <h1 id="page-title" className="display">{title}</h1>
        <p className="lead">This page is under construction.</p>
        <Link to="/" className="btn">Back to home</Link>
      </div>
    </section>
  );
}

export default PlaceholderPage;
