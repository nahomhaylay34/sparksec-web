import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { removeBackground } from '../utils/removeBg';
import rawLogoUrl from '../assets/images/logo.jpg';
import './Footer.css';

// Social Icons
const InstagramIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.981C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm3.98-10.181a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"/></svg>
);

const WhatsAppIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M11.95 0h-.01C5.353 0 .011 5.341.011 11.93c0 2.155.568 4.257 1.644 6.104L0 23.993l6.106-1.6a11.896 11.896 0 005.834 1.528h.01c6.586 0 11.927-5.34 11.927-11.928C23.878 5.341 18.536 0 11.95 0zm6.541 17.202c-.276.78-1.583 1.472-2.288 1.588-.636.105-1.46.223-4.103-.872-3.18-1.318-5.265-4.568-5.424-4.781-.159-.214-1.294-1.722-1.294-3.284 0-1.562.812-2.33 1.101-2.637.288-.306.626-.381.834-.381.208 0 .416.002.6.012.195.01.455-.077.712.544.276.666.945 2.302 1.028 2.473.084.171.139.37.034.582-.105.212-.159.339-.317.525-.159.186-.339.403-.48.552-.159.171-.328.358-.142.679.186.32 .827 1.365 1.777 2.213 1.229 1.096 2.247 1.434 2.569 1.583.322.148.513.125.704-.094.19-.22.827-1.049 1.047-1.411.22-.361.44-.302.738-.194.298.109 1.884.887 2.207 1.049.323.161.538.243.618.375.078.134.078.776-.198 1.556z" /></svg>
);

const TikTokIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v7.2c0 1.25-.4 2.5-1.13 3.51-.72 1.05-1.8 1.8-3.03 2.1-1.25.32-2.58.17-3.73-.39-1.22-.59-2.18-1.55-2.69-2.78-.51-1.29-.53-2.73-.08-4.04.42-1.25 1.28-2.31 2.38-2.95 1.13-.67 2.45-.88 3.73-.67V14c-.69-.13-1.4-.04-2.03.26-.64.3-1.18.79-1.48 1.4-.3.62-.35 1.33-.16 1.98.18.67.65 1.24 1.24 1.56.6.32 1.29.38 1.95.23.63-.16 1.18-.58 1.5-1.17.3-.59.4-1.27.35-1.94v-16z" /></svg>
);

const TelegramIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.833 7.37-2.131 10.02c-.15.68-.56.84-1.13.52l-3.13-2.31-1.51 1.45c-.17.17-.31.31-.63.31l.22-3.2 5.82-5.26c.25-.22-.05-.35-.39-.12l-7.2 4.53-3.1-.97c-.67-.21-.69-.67.14-1l12.14-4.68c.56-.2.1 1.09.96.71z"/></svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/></svg>
);

export default function Footer() {
  const [displayLogo, setDisplayLogo] = useState(rawLogoUrl);

  useEffect(() => {
    const applyLogo = () => {
      const isDark = document.documentElement.classList.contains('dark');
      removeBackground(rawLogoUrl, isDark).then(url => setDisplayLogo(url));
    };

    applyLogo();

    // Watch for theme class changes on <html>
    const observer = new MutationObserver(applyLogo);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const socialMedias = [
    { name: 'Instagram', icon: <InstagramIcon />, url: 'https://www.instagram.com/sparkctv?igsh=cWdyM3EyaDNobGF6' },
    { name: 'WhatsApp', icon: <WhatsAppIcon />, url: '#' },
    { name: 'TikTok', icon: <TikTokIcon />, url: 'https://www.tiktok.com/@sparkcctv?_r=1&_t=ZS-95WxlyjWoRp' },
    { name: 'Telegram', icon: <TelegramIcon />, url: 'https://t.me/sparkse0' },
    { name: 'Facebook', icon: <FacebookIcon />, url: '#' },
  ];

  return (
    <footer className="footer section">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo-container" style={{ marginBottom: '1.5rem' }}>
            <img 
              src={displayLogo} 
              alt="SparkSec Logo" 
              style={{ height: '54px', width: 'auto', objectFit: 'contain', marginRight: '6px' }} 
            />
            <span className="logo-text">SPARK<span className="text-gradient">SEC</span></span>
          </div>
          <p className="footer-tagline">
            We guard. We protect. We secure. Advanced CCTV installation and security solutions across Ethiopia.
          </p>
          <div className="social-links-2d">
            {socialMedias.map((social, index) => (
              <a 
                key={index} 
                href={social.url} 
                target="_blank"
                rel="noopener noreferrer"
                className="social-icon" 
                aria-label={social.name}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="home" smooth={true}>Home</Link></li>
            <li><Link to="services" smooth={true}>Services</Link></li>
            <li><Link to="why-us" smooth={true}>Why Choose Us</Link></li>
            <li><Link to="partners" smooth={true}>Our Partners</Link></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact Info</h4>
          <ul>
            <li>Ethiopia, Addis Ababa, Bole</li>
            <li>Sheger Building, 1st Floor</li>
            <li>+251 919 481 688</li>
            <li>+251 970 217 223</li>
            <li>info.sparksecurity@gmail.com</li>
          </ul>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Spark Security. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
