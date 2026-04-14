import React, { Suspense, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Center, ContactShadows } from '@react-three/drei';

function Model({ url, mouse, initialRotation = [0, 0, 0] }) {
  const { scene } = useGLTF(url);
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      // Mouse tracking ONLY on the X-axis (sideways), relative to initial Y
      const targetRotationY = initialRotation[1] + (mouse.current.x * (Math.PI / 3));
      
      meshRef.current.rotation.y += (targetRotationY - meshRef.current.rotation.y) * 0.05;
      meshRef.current.rotation.x = initialRotation[0]; 
      meshRef.current.rotation.z = initialRotation[2];
    }
  });

  return (
    <Center>
      <primitive ref={meshRef} object={scene} scale={2} />
    </Center>
  );
}

export default function FooterIcon3D({ url, rotation }) {
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="footer-3d-icon">
      <Canvas camera={{ position: [0, 0, 4], fov: 35 }} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={1.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} />
        <Suspense fallback={null}>
          <Model url={url} mouse={mouse} initialRotation={rotation} />
          <Environment preset="city" />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={5} blur={2.5} far={1} />
        </Suspense>
      </Canvas>
    </div>
  );
}
