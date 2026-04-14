import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

export default function CCTVModel({ mouseTrack = false, showHotspots = false, HotspotComponent = null }) {
  const group = useRef();
  const head = useRef();

  useFrame((state) => {
    if (mouseTrack && head.current) {
      // Full screen cursor tracking
      // pointer.x goes from -1 (left) to 1 (right)
      // pointer.y goes from -1 (bottom) to 1 (top)
      const targetRotY = -state.pointer.x * (Math.PI / 1.5); 
      const targetRotX = -state.pointer.y * (Math.PI / 3); 

      head.current.rotation.y += (targetRotY - head.current.rotation.y) * 0.1;
      head.current.rotation.x += (targetRotX - head.current.rotation.x) * 0.1;
    } else if (group.current && !mouseTrack) {
      group.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={group} dispose={null} scale={1.5}>
      {/* Wall Mount Plate */}
      <mesh position={[0, -0.4, -0.8]} rotation={[0, 0, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.1, 32]} />
        <meshStandardMaterial color="#2d2d2d" metalness={0.6} roughness={0.4} />
      </mesh>
      
      {/* Wall Mount Arm */}
      <mesh position={[0, -0.4, -0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8, 16]} />
        <meshStandardMaterial color="#3d3d3d" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Swivel Joint */}
      <mesh position={[0, -0.4, 0]}>
        <sphereGeometry args={[0.15, 32, 32]} />
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </mesh>
      
      {/* Moving Head - Camera Body */}
      {/* Initial rotation to point forward if needed, but we manage it dynamically in useFrame if mouseTrack is true. If false, we set default. */}
      <group ref={head} position={[0, -0.4, 0]} rotation={[0, 0, 0]}>
        {/* Connection from joint */}
        <mesh position={[0, 0, -0.2]}>
          <boxGeometry args={[0.12, 0.12, 0.4]} />
          <meshStandardMaterial color="#2d2d2d" />
        </mesh>

        <group position={[0, 0, 0]}>
          {showHotspots && HotspotComponent && (
            <HotspotComponent position={[0, 0.3, 0]} label="Body" content="Weather Resistant (IP67) Aluminum Alloy" />
          )}

          {/* Main Housing - Dark Gray Rectangular */}
          <mesh position={[0, 0.1, 0.4]}>
            <boxGeometry args={[0.45, 0.45, 1.1]} />
            <meshStandardMaterial color="#2d2d2d" metalness={0.6} roughness={0.4} />
          </mesh>

          {/* Sunshield Overhang */}
          <mesh position={[0, 0.35, 0.45]}>
            <boxGeometry args={[0.5, 0.05, 1.3]} />
            <meshStandardMaterial color="#222222" metalness={0.5} roughness={0.5} />
          </mesh>
          <mesh position={[0, 0.35, 1.1]} rotation={[-0.1, 0, 0]}>
            <boxGeometry args={[0.5, 0.05, 0.15]} />
            <meshStandardMaterial color="#222222" metalness={0.5} roughness={0.5} />
          </mesh>

          {/* Front Face Plate */}
          <mesh position={[0, 0.1, 0.96]}>
            <boxGeometry args={[0.43, 0.43, 0.05]} />
            <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.3} />
          </mesh>

          {/* Lens Bezel */}
          <mesh position={[0, 0.1, 0.98]}>
            <cylinderGeometry args={[0.16, 0.16, 0.02, 32]} rotation={[Math.PI / 2, 0, 0]} />
            <meshStandardMaterial color="#050505" />
          </mesh>

          {/* Lens Glass */}
          <mesh position={[0, 0.1, 0.99]}>
             <cylinderGeometry args={[0.12, 0.12, 0.01, 32]} rotation={[Math.PI / 2, 0, 0]} />
             <meshStandardMaterial color="#000000" metalness={1} roughness={0} />
          </mesh>
          
          {showHotspots && HotspotComponent && (
            <HotspotComponent position={[0, 0.1, 1.05]} label="Lens" content="4K Ultra HD Recording with Night Vision" />
          )}

          {/* IR Sensor Window below lens */}
          <mesh position={[0, -0.05, 0.98]}>
            <boxGeometry args={[0.18, 0.08, 0.02]} />
            <meshStandardMaterial color="#0a0a0a" metalness={0.9} roughness={0.2} />
          </mesh>
        </group>
      </group>
      {showHotspots && HotspotComponent && (
        <HotspotComponent position={[0, -0.5, -0.8]} label="Base" content="Adjustable Wall/Ceiling Mount" />
      )}
    </group>
  );
}
