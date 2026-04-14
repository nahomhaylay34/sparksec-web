import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

export default function Contact() {
  const formRef = React.useRef();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    service: 'installation',
    message: ''
  });
  
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 6000);
        setFormData({ name: '', phone: '', email: '', location: '', service: 'installation', message: '' });
      } else {
        setError(result.error || 'Failed to send. Please try again.');
      }
    } catch (err) {
      setError('Could not reach the mail server. Please ensure it is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section className="section contact-section">
      <div className="contact-container">
        
        {/* Contact Info (Left) */}
        <motion.div 
          className="contact-info"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
            Get in <span className="text-gradient">Touch</span>
          </h2>
          <p className="contact-subtitle">Secure your premises today. Reach out for a free consultation and quote.</p>
          
          <div className="info-cards">
            <div className="info-card glass">
              <Phone className="info-icon" />
              <div>
                <h4>Call Us</h4>
                <a href="tel:+251919481688">+251 919 481 688</a><br/>
                <a href="tel:+251970217223">+251 970 217 223</a>
              </div>
            </div>
            
            <div className="info-card glass">
              <Mail className="info-icon" />
              <div>
                <h4>Email Us</h4>
                <a href="mailto:info.sparksecurity@gmail.com">info.sparksecurity@gmail.com</a>
              </div>
            </div>
            
            <div className="info-card glass">
              <MapPin className="info-icon" />
              <div>
                <h4>Address</h4>
                <p>Ethiopia, Addis Ababa, Bole<br/>Sheger Building, 1st Floor</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (Right) */}
        <motion.div 
          className="contact-form-wrapper glass"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {submitted ? (
            <div className="success-message">
              <h3>Thank You!</h3>
              <p>Your request has been received. We will contact you shortly.</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
              <h3 className="form-title">Request Free Consultation</h3>
              
              <div className="form-group">
                <input type="text" name="name" placeholder="Full Name" required value={formData.name} onChange={handleChange} />
              </div>
              
              <div className="form-group grid-2">
                <input type="tel" name="phone" placeholder="Phone Number" required value={formData.phone} onChange={handleChange} />
                <input type="email" name="email" placeholder="Email Address" required value={formData.email} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <input type="text" name="location" placeholder="City/Location" required value={formData.location} onChange={handleChange} />
              </div>
              
              <div className="form-group">
                <select name="service" value={formData.service} onChange={handleChange}>
                  <option value="installation">CCTV Installation</option>
                  <option value="maintenance">Maintenance & Repair</option>
                  <option value="supply">Equipment Supply</option>
                  <option value="other">Other Security Solutions</option>
                </select>
              </div>
              
              <div className="form-group">
                <textarea name="message" placeholder="Tell us about your requirements..." rows="4" required value={formData.message} onChange={handleChange}></textarea>
              </div>
              
              {error && (
                <p style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '0.5rem' }}>{error}</p>
              )}

              <button type="submit" className="btn-primary w-full" disabled={loading}>
                <Send size={18} /> {loading ? 'Sending...' : 'Send Request'}
              </button>
            </form>
          )}
        </motion.div>

      </div>
    </section>
  );
}
