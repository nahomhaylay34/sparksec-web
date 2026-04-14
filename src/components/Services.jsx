import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Settings, PackageOpen } from 'lucide-react';
import './Services.css';

export default function Services() {
  const [activeCard, setActiveCard] = useState(null);

  const services = [
    {
      icon: <Wrench size={48} className="service-icon" />,
      title: "Installation",
      description: "Professional CCTV setup by expert technicians with precise positioning for maximum coverage.",
      details: [
        "Comprehensive Site Survey",
        "Expert Cable Concealment",
        "Strategic Camera Mounting",
        "NVR/DVR Setup & Config",
        "Secure Network Integration"
      ]
    },
    {
      icon: <Settings size={48} className="service-icon" />,
      title: "Maintenance",
      description: "24/7 support, troubleshooting, and repair services to keep your security systems online.",
      details: [
        "Lens Cleaning & Focusing",
        "Routine Firmware Updates",
        "HDD Health Monitoring",
        "Wiring & Connection Inspection",
        "Rapid Remote Troubleshooting"
      ]
    },
    {
      icon: <PackageOpen size={48} className="service-icon" />,
      title: "Supply",
      description: "Top-quality cameras and security equipment sourced directly from trusted global brands.",
      details: [
        "High-res Analog & IP Cameras",
        "Network Video Recorders",
        "Surveillance Grade HDDs",
        "PoE Switches & Injectors",
        "Industrial Security Cables"
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section className="section services-section">
      <motion.h2 
        className="section-title"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        Our <span className="text-gradient">Services</span>
      </motion.h2>

      <motion.div 
        className="services-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {services.map((service, index) => {
          const isActive = activeCard === index;
          return (
            <motion.div 
              key={index} 
              className="service-card-wrapper"
              variants={itemVariants}
              whileHover={isActive ? {} : { y: -10, scale: 1.02 }}
              animate={{ 
                scale: isActive ? 1.15 : 1,
                zIndex: isActive ? 20 : 1
              }}
              transition={{ duration: 0.4 }}
              onClick={() => setActiveCard(isActive ? null : index)}
            >
              <div className="service-card-3d">
                <motion.div
                  className="service-card-inner"
                  animate={{ rotateY: isActive ? 180 : 0 }}
                  transition={{ duration: 0.6, type: "spring", stiffness: 200, damping: 20 }}
                >
                  <div className="service-card-front glass">
                    <div className="icon-wrapper">
                      {service.icon}
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                  
                  <div className="service-card-back glass">
                    <h3>{service.title} Details</h3>
                    <ul>
                      {service.details.map((detail, i) => (
                        <li key={i}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}
