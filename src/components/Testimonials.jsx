import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    {
      name: 'Amanuel Kebede',
      company: 'Addis Retail Group',
      initial: 'A',
      text: "SparkSec transformed our retail branches. The 4K optics on their cameras are unmatched, and their installation team was incredibly professional.",
    },
    {
      name: 'Betelhem Girma',
      company: 'Horizon Logistics',
      initial: 'B',
      text: "As a logistics company, 24/7 reliability is key. Their all-weather durable cameras have survived the harshest rains without a single glitch. Highly recommended.",
    },
    {
      name: 'Dr. Dawit T.',
      company: 'Pioneer Medical Center',
      initial: 'D',
      text: "Security is vital for our patients. The team delivered exactly what they promised—a seamless, high-tech CCTV system covering every angle flawlessly.",
    }
  ];

  return (
    <section className="section testimonials-section">
      <div className="testimonials-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">
            Trusted by <span className="text-gradient">Local Leaders</span>
          </h2>
          <p style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--text-muted)' }}>
            Join dozens of businesses across Addis Ababa who trust SparkSec for robust, modern security solutions.
          </p>
        </motion.div>

        <div className="testimonials-grid">
          {reviews.map((review, idx) => (
            <motion.div 
              key={idx}
              className="testimonial-card glass"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 * idx }}
            >
              <div className="stars">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" stroke="none" />)}
              </div>
              <p className="testimonial-text">"{review.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">{review.initial}</div>
                <div className="author-info">
                  <h4>{review.name}</h4>
                  <p>{review.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
