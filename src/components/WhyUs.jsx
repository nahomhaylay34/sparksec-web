import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ShieldCheck } from 'lucide-react';
import './WhyUs.css';

export default function WhyUs() {
  const points = [
    "Experienced & Certified technicians",
    "Cost-effective security solutions",
    "Nationwide service across Ethiopia",
    "24/7 dedicated support team",
    "Strong after-sales maintenance"
  ];

  return (
    <section className="section why-us-section">
      <div className="why-us-container">
        <motion.div 
          className="why-us-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            Why Choose <span className="text-gradient">Spark Security</span>
          </h2>
          <p className="why-us-subtitle">
            We don't just install cameras; we build a continuous shield of protection around your assets.
          </p>
          
          <ul className="benefits-list">
            {points.map((point, idx) => (
              <motion.li 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <CheckCircle2 className="check-icon" size={24} />
                <span>{point}</span>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        <motion.div 
          className="why-us-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="shield-container glass">
            <div className="shield-glow"></div>
            <ShieldCheck size={180} className="shield-icon" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
