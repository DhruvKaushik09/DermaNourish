import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';
// Transparent logo (logo.png from the login update), saved in src/assets/
import logo from '../assets/logo.png';
import './Navbar.css';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Learn', href: '/#learn' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoverX, setHoverX] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();

  const activeIndex = navItems.findIndex((item) => {
    if (item.href === '/') {
      return location.pathname === '/' && !location.hash;
    }

    if (item.href.startsWith('/#')) {
      return (
        location.pathname === '/' &&
        location.hash === item.href.substring(1)
      );
    }

    return location.pathname === item.href;
  });

  useEffect(() => {
    setMenuOpen(false);
    setHoverX(null);
  }, [location.pathname, location.hash]);

  // Switch to the translucent glass style once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMouseMove = (event) => {
    if (!navRef.current) return;

    const rect = navRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;

    setHoverX(x);
    navRef.current.style.setProperty('--spotlight-x', `${x}px`);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="navbar-shell container">
        <Link to="/" className="brand" aria-label="DermaNourish home">
          <img
            src={logo}
            alt="DermaNourish — AI-powered personalized skincare"
            className="brand-logo is-ready"
          />
        </Link>

        <nav
          ref={navRef}
          className={`spotlight-nav ${
            hoverX !== null ? 'is-hovering' : ''
          }`}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setHoverX(null)}
          aria-label="Main navigation"
        >
          <span className="nav-spotlight" aria-hidden="true" />
          <span className="nav-ambience" aria-hidden="true" />

          <ul className="nav-list">
            {navItems.map((item, index) => (
              <li key={item.label}>
                <Link
                  to={item.href}
                  className={`spotlight-link ${
                    activeIndex === index ? 'active' : ''
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <Link to="/login" className="nav-login">
            Login
          </Link>

          <Link to="/signup" className="candy-button">
            Get Started
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        {menuOpen && (
          <div className="mobile-navigation">
            {navItems.map((item) => (
              <Link key={item.label} to={item.href}>
                {item.label}
              </Link>
            ))}

            <Link to="/login">Login</Link>

            <Link to="/signup" className="candy-button">
              Get Started
              <ArrowUpRight size={17} />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}