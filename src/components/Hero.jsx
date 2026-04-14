import React, { Suspense, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import { Phone, Mail } from 'lucide-react';
import './Hero.css';

// Preload to ensure visibility on mount
useGLTF.preload('/object_0.glb');

// Refined model component with cursor tracking and wall-mount pivot
function InteractiveCamera({ url }) {
  const { scene } = useGLTF(url);
  const pivotRef = useRef();
  const globalMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (event) => {
      // Normalize to -1 to +1 (R3F pointer standard: top is y=1, bottom is y=-1)
      globalMouse.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      globalMouse.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (pivotRef.current) {
      // 1. Mouse Tracking (Lens follow explicitly over the whole window)
      // Smooth tracking range for a modern security camera feel
      const targetRotationY = globalMouse.current.x * (Math.PI / 3) + Math.PI; 
      const targetRotationX = -globalMouse.current.y * (Math.PI / 6) + 0.1; 
      
      // Pivot around the mount point with responsive lerp
      pivotRef.current.rotation.y += (targetRotationY - pivotRef.current.rotation.y) * 0.1;
      pivotRef.current.rotation.x += (targetRotationX - pivotRef.current.rotation.x) * 0.1;
    }
  });

  return (
    <group ref={pivotRef} position={[0, 0, 0]}>
      {/* 
        OFFSET: Precise model shift in Z to anchor the back bracket.
        Z=-1.3 ensures the opposite edge is the center of rotation.
      */}
      <primitive 
        object={scene} 
        scale={2.8} 
        position={[0, 0, -1.3]} 
        rotation={[0.1, Math.PI, 0]} 
      />
    </group>
  );
}

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-bg-gradient" />
      
      <div className="hero-content">
        <motion.div 
          className="hero-text"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        >
          <div className="hero-badge">
            <span className="badge-dot" />
            Premium Security Solutions
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            WE GUARD. WE PROTECT.<br />
            WE SECURE.
          </motion.h1>
          
          <motion.p 
            className="hero-subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Advanced CCTV installation and security solutions across Ethiopia.
          </motion.p>
          
          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <a href="tel:+251900000000" className="btn-primary">
              <Phone size={20} /> Call Now
            </a>
            <Link to="contact" smooth={true} offset={-70} duration={500} className="btn-secondary">
              <Mail size={20} /> Request Quote
            </Link>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-3d"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          <div className="canvas-container">
            <Canvas 
              camera={{ position: [0, 0, 11], fov: 40 }}
              gl={{ 
                antialias: true,
                alpha: true,
                powerPreference: 'high-performance',
              }}
              dpr={1}
            >
              {/* Ultra-high intensity multi-point lighting to guarantee model visibility */}
              <ambientLight intensity={1.5} />
              <directionalLight position={[10, 10, 10]} intensity={3.5} color="#ffffff" />
              <directionalLight position={[-10, 5, 10]} intensity={2.5} color="#ffffff" />
              <pointLight position={[5, 5, 8]} intensity={2} />
              <Suspense fallback={null}>
                <InteractiveCamera url="/object_0.glb" />
              </Suspense>
            </Canvas>
          </div>
        </motion.div>
      </div>
    </section>
  );
}



