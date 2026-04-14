import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhyUs from '../components/WhyUs';
import Testimonials from '../components/Testimonials';
import Partners from '../components/Partners';
import MapSection from '../components/Map';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { Phone } from 'lucide-react';

export default function Home() {
  return (
    <div className="app-container">
      <Navbar />
      
      <main>
        <Hero />
        <div id="services"><Services /></div>
        <div id="why-us"><WhyUs /></div>
        <div id="testimonials"><Testimonials /></div>
        <div id="partners"><Partners /></div>
        <div id="coverage"><MapSection /></div>
        <div id="contact"><Contact /></div>
      </main>

      <Footer />

      {/* Floating WhatsApp / Call Button */}
      <a href="tel:+251900000000" className="whatsapp-float" aria-label="Call Now">
        <Phone size={28} />
      </a>
    </div>
  );
}
