import React, { Suspense, useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, OrbitControls, Html, useGLTF } from '@react-three/drei';
import { motion } from 'framer-motion';
import './Showcase3D.css';

// Cache Buster: 2026-04-11-v2

// Component to load and display the GLB model
function Model({ url }) {
  const { scene } = useGLTF(url);
  const modelRef = useRef();

  useFrame((state) => {
    if (modelRef.current) {
      // Gentle auto-rotation
      modelRef.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });

  return <primitive ref={modelRef} object={scene} scale={2.5} position={[0, -1, 0]} />;
}

// Hotspot component for 3D annotations
function Hotspot({ position, label, content }) {
  const [open, setOpen] = useState(false);

  return (
    <group position={position}>
      <Html center zIndexRange={[100, 0]}>
        <div className="hotspot-container" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
          <div className="hotspot-dot"></div>
          {open && (
            <div className="hotspot-tooltip">
              <h4>{label}</h4>
              <p>{content}</p>
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}

export default function Showcase3D() {
  const [inView, setInView] = useState(false);
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section className="section showcase-section" ref={sectionRef}>
      <div className="showcase-header">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Discover Our <span className="text-gradient">Technology</span>
        </motion.h2>
        <p>Interact with our premium model to explore key security features.</p>
      </div>

      <motion.div 
        className="showcase-container glass"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {inView ? (
          <Canvas camera={{ position: [3, 2, 5], fov: 45 }}>
            <ambientLight intensity={1.5} />
            <directionalLight position={[10, 10, 10]} intensity={2} color="#ffffff" />
            <directionalLight position={[-10, 5, 5]} intensity={1} color="#ffffff" />
            <Suspense fallback={<Html center><div className="loading">Loading 3D Model...</div></Html>}>
              <Model url="/object_0.glb" />
              <Hotspot position={[0, -0.8, 0.5]} label="Advanced Mount" content="Flexible 3-axis rotation for perfect angles." />
              <Hotspot position={[0, 0.5, 0.2]} label="Durable Housing" content="IP67-rated aluminum alloy for all-weather protection." />
              <Hotspot position={[0, 0.2, 1.2]} label="4K Optics" content="Ultra-wide lens with infrared night vision up to 30m." />
            </Suspense>
            <OrbitControls 
              enableZoom={false} 
              minPolarAngle={Math.PI / 4} 
              maxPolarAngle={Math.PI / 1.5} 
            />
          </Canvas>
        ) : (
          <div className="showcase-placeholder" style={{ height: '500px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <p style={{ color: 'var(--text-muted)' }}>Scroll to view 3D Showcase</p>
          </div>
        )}
        
        <div className="showcase-hint">
          <span>&#8592; Drag to rotate &#8594;</span>
        </div>
      </motion.div>
    </section>
  );
}

