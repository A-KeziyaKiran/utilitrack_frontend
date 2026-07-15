import React, { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';
import './Navbar.css';

const NAV_LINKS = [
  { id: 'home',     label: 'Home'         },
  { id: 'services', label: 'Modules'      },
  { id: 'insights', label: 'Architecture' },
  { id: 'contact',  label: 'Contact'      },
];

function goTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function Navbar({ onLogin }) {
  const { theme, toggleTheme } = useTheme();
  const [active,   setActive]   = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  /* scroll shadow */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    fn();
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* active section via IntersectionObserver */
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-15% 0px -70% 0px', threshold: 0 }
    );
    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  /* close mobile menu on outside click */
  useEffect(() => {
    if (!menuOpen) return;
    const fn = (e) => { if (!e.target.closest('.navbar')) setMenuOpen(false); };
    document.addEventListener('pointerdown', fn);
    return () => document.removeEventListener('pointerdown', fn);
  }, [menuOpen]);

  return (
    <nav className={['navbar', scrolled && 'scrolled', menuOpen && 'menu-open'].filter(Boolean).join(' ')}>

      {/* Brand */}
      <button className="navbar-brand" onClick={() => goTo('home')}>
        <div className="nb-mark">
          <span className="nb-hex" aria-hidden>⬡</span>
          <span className="nb-letter">U</span>
        </div>
        <div className="nb-copy">
          <span className="nb-wordmark">
            <span className="h-U">U</span><span className="h-t">t</span>
            <span className="h-i">i</span><span className="h-l">l</span>
            <span className="h-i2">i</span><span className="h-T">T</span>
            <span className="h-r">r</span><span className="h-a">a</span>
            <span className="h-c">c</span><span className="h-k">k</span>
          </span>
          <span className="nb-tag">Utility Operations Platform</span>
        </div>
      </button>

      {/* Nav links */}
      <div className={`nb-links${menuOpen ? ' is-open' : ''}`}>
        {NAV_LINKS.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`nb-link${active === id ? ' is-active' : ''}`}
            onClick={e => { e.preventDefault(); goTo(id); setMenuOpen(false); }}
          >
            {label}
          </a>
        ))}
      </div>

      {/* Actions */}
      <div className="nb-actions">
        <button className="nb-theme-btn" onClick={toggleTheme} aria-label="Toggle theme">
          <span className="nb-theme-icon">{theme === 'dark' ? '☀️' : '🌙'}</span>
          <span className="nb-theme-lbl">{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
        <button className="nb-signin-btn" onClick={onLogin}>
          Sign In <span className="nb-arrow" aria-hidden>→</span>
        </button>
        <button
          className={`nb-burger${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(v => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
