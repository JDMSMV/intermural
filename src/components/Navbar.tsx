'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';

const navLinks = [
  { href: '/catalog', label: 'Collections' },
  { href: '/#philosophy', label: 'Philosophy' },
  { href: '/schools', label: 'Schools' },
  { href: 'mailto:john@seasonsathletic.com', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isOpaque = scrolled || menuOpen;

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: isOpaque ? '#F0E8DB' : 'transparent',
        borderBottom: isOpaque ? '1px solid rgba(26,16,8,0.12)' : 'none',
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
    >
      <div style={{
        maxWidth: 1280,
        margin: '0 auto',
        padding: '0 48px',
        height: 60,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* Wordmark */}
        <Link
          href="/"
          style={{
            fontFamily: "'Libre Baskerville', Georgia, serif",
            fontSize: 18,
            fontWeight: 700,
            color: isOpaque ? '#3C1012' : '#F5EDD5',
            textDecoration: 'none',
            letterSpacing: '-0.01em',
            transition: 'color 0.4s ease',
          }}
        >
          Seasons™
        </Link>

        {/* Center Nav — Desktop only */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: 36 }}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontFamily: "'Courier Prime', monospace",
                fontSize: 10,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: isOpaque ? '#1A1008' : 'rgba(245,237,213,0.6)',
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          className="md:hidden"
          style={{
            color: isOpaque ? '#3C1012' : '#F5EDD5',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            transition: 'color 0.4s ease',
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            {menuOpen
              ? <path d="M18 6 6 18M6 6l12 12" />
              : (
                <>
                  <line x1="3" y1="7" x2="21" y2="7" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="17" x2="21" y2="17" />
                </>
              )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden"
          style={{
            background: '#F0E8DB',
            borderTop: '1px solid rgba(26,16,8,0.08)',
            padding: '32px 48px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Courier Prime', monospace",
                fontSize: 12,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: '#3C1012',
                textDecoration: 'none',
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
