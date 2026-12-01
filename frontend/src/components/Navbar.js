import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

const items = [
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['skills', 'Skills'],
  ['about', 'About'],
  ['contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  return (
    <header className="site-header">
      <nav className="page-width navigation" aria-label="Main navigation">
        <a
          className="wordmark"
          href={location.pathname === '/' ? '#home' : '/'}
          aria-label="Rohan Shinde, home"
        >
          rs<span>.</span>
        </a>
        <div className="nav-desktop">
          {items.map(([id, label]) => (
            <a href={`/#${id}`} key={id}>
              {label}
            </a>
          ))}
          <a className="nav-resume" href="/resume">
            Resume
          </a>
          <ThemeToggle />
        </div>
        <button
          className="mobile-menu-button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </nav>
      {open && (
        <div className="mobile-navigation page-width" id="mobile-navigation">
          {items.map(([id, label]) => (
            <a href={`/#${id}`} key={id} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="/resume" onClick={() => setOpen(false)}>
            Resume
          </a>
          <ThemeToggle />
        </div>
      )}
    </header>
  );
}
