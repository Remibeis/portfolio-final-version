import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'HOME', icon: '~/' },
    { path: '/projects', label: 'PROJECTS', icon: './projects' },
    { path: '/contact', label: 'CONTACT', icon: './contact' },
  ];

  return (
    <nav className={`cyber-navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        {/* Logo / Brand */}
        <Link to="/" className="nav-brand">
          <div className="brand-icon">
            <span className="bracket">[</span>
            <span className="brand-letter">R</span>
            <span className="bracket">]</span>
          </div>
          <div className="brand-text">
            <span className="brand-name">REMI_BEIS</span>
            <span className="brand-title">Cybersecurity Student</span>
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="nav-links">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="link-icon">{item.icon}</span>
              <span className="link-label">{item.label}</span>
              <span className="link-underline"></span>
            </Link>
          ))}
        </div>

        {/* Status indicator */}
        <div className="nav-status">
          <span className="status-dot"></span>
          <span className="status-text">ONLINE</span>
        </div>
      </div>

      {/* Decorative scan line */}
      <div className="nav-scanline"></div>
    </nav>
  );
}
