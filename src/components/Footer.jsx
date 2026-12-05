import { Link } from 'react-router-dom';
import { navLinks } from '../data';
import logo from '../assets/logo.svg';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="fgrid">
          <div className="flogo">
            <img src={logo} alt="Little Lemon" width="148" height="40" />
          </div>

          <nav aria-labelledby="footer-nav-title">
            <h2 id="footer-nav-title" className="section-title">Navigation</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="contact-title">
            <h2 id="contact-title" className="section-title">Contact</h2>
            <address>
              <ul>
                <li>Address, Chicago</li>
                <li><a href="tel:+13125550123">(312) 555-0123</a></li>
                <li><a href="mailto:info@littlelemon.example">info@littlelemon.example</a></li>
              </ul>
            </address>
          </section>

          <section aria-labelledby="social-title">
            <h2 id="social-title" className="section-title">Social Media Links</h2>
            <ul>
              <li><a href="https://facebook.com">Facebook</a></li>
              <li><a href="https://instagram.com">Instagram</a></li>
              <li><a href="https://x.com">X / Twitter</a></li>
            </ul>
          </section>
        </div>
        <p className="copy">
          <small>© {new Date().getFullYear()} Little Lemon. Student project, Meta Front-End Developer.{' '}
            Customer photos from <a href="https://unsplash.com">Unsplash</a>.</small>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
