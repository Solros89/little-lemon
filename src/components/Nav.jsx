import { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { navLinks } from '../data';
import hamburger from '../assets/hamburger.svg';

function Nav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  // Escape closes the mobile menu and returns focus to the toggle
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <nav className="nav" aria-label="Main menu">
      <button
        ref={buttonRef}
        className="menu-btn"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="nav-links"
        onClick={() => setOpen(!open)}
      >
        <img src={hamburger} alt="" width="28" height="20" />
      </button>

      <ul id="nav-links" className={open ? 'nav-links open' : 'nav-links'}>
        {navLinks.map((link) => (
          <li key={link.to}>
            <NavLink
              to={link.to}
              end
              className={link.highlight ? 'reserve' : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Nav;
