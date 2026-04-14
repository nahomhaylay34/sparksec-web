import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { removeBackground } from '../utils/removeBg';
import rawLogoUrl from '../assets/images/logo.jpg';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [displayLogo, setDisplayLogo] = useState(rawLogoUrl);

  useEffect(() => {
    // Re-process logo color whenever theme changes
    const isDark = theme === 'dark';
    removeBackground(rawLogoUrl, isDark).then(url => {
      setDisplayLogo(url);
    });
  }, [theme]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', to: 'home' },
    { name: 'Services', to: 'services' },
    { name: 'Why Us', to: 'why-us' },
    { name: 'Products', to: 'partners' },
    { name: 'Contact', to: 'contact' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass' : ''}`}>
      <div className="nav-content">
        <div className="logo-container">
          <img 
            src={displayLogo} 
            alt="SparkSec Logo" 
            style={{ height: '54px', width: 'auto', objectFit: 'contain', marginRight: '6px' }} 
          />
          <span className="logo-text">SPARK<span className="text-gradient">SEC</span></span>
        </div>

        {/* Desktop Nav */}
        <ul className="desktop-nav">
          {navLinks.map((link) => (
            <li key={link.name}>
              <Link 
                activeClass="active" 
                to={link.to} 
                spy={true} 
                smooth={true} 
                offset={-70} 
                duration={500}
                className="nav-link"
              >
                {link.name}
              </Link>
            </li>
          ))}
          <li>
            <Link to="contact" smooth={true} offset={-70} duration={500}>
              <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}>Get Quote</button>
            </Link>
          </li>
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button 
            onClick={toggleTheme} 
            aria-label="Toggle Dark Mode"
            style={{ background: 'transparent', border: 'none', color: 'var(--text-h)', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
          >
            {theme === 'dark' ? <Sun size={24} /> : <Moon size={24} />}
          </button>
          
          {/* Mobile Toggle */}
          <button className="mobile-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="mobile-nav glass">
          <ul>
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link 
                  activeClass="active" 
                  to={link.to} 
                  spy={true} 
                  smooth={true} 
                  offset={-70} 
                  duration={500}
                  className="nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
