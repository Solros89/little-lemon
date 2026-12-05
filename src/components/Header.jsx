import { Link } from 'react-router-dom';
import Nav from './Nav';
import logo from '../assets/logo.svg';

function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" aria-label="Little Lemon – home">
          <img className="logo" src={logo} alt="Little Lemon" width="148" height="40" />
        </Link>
        <Nav />
      </div>
    </header>
  );
}

export default Header;
