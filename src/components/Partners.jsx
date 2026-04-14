import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Video, ScanEye } from 'lucide-react';
import './Partners.css';

export default function Partners() {
  const partners = [
    { name: "HIKVISION", icon: <Eye size={36} /> },
    { name: "UNIVIEW", icon: <Video size={36} /> },
    { name: "EZVIZ", icon: <ScanEye size={36} /> },
    { name: "DAHUA", icon: <Eye size={36} /> }, // Added for symmetry
  ];

  return (
    <section className="partners-section">
      <div className="section">
        <h2 className="section-title">Trusted <span className="text-gradient">Partners</span></h2>
        
        <div className="partners-logo-strip">
          {partners.map((partner, index) => (
            <motion.div 
              key={index} 
              className="partner-logo"
              whileHover={{ scale: 1.1, filter: "grayscale(0%)" }}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {partner.icon}
              <span className="partner-name">{partner.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
