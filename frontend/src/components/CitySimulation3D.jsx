import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Grid, Environment, Text } from '@react-three/drei';
import * as THREE from 'three';

// A dynamic grid representing the "Digital Twin" city layout
function CityGrid({ aqi }) {
  const gridColor = aqi > 200 ? '#ffb4ab' : aqi > 100 ? '#F59E0B' : '#89ceff';
  
  return (
    <group>
      <Grid 
        args={[20, 20]} 
        cellSize={0.5} 
        cellThickness={1} 
        cellColor={gridColor} 
        sectionSize={2} 
        sectionThickness={1.5} 
        sectionColor={gridColor} 
        fadeDistance={25} 
        fadeStrength={1} 
        position={[0, -1, 0]}
      />
      {/* Some abstract 3D boxes representing buildings */}
      {Array.from({ length: 30 }).map((_, i) => {
        const h = Math.random() * 2 + 0.5;
        const x = (Math.random() - 0.5) * 15;
        const z = (Math.random() - 0.5) * 15;
        return (
          <mesh key={i} position={[x, h/2 - 1, z]}>
            <boxGeometry args={[0.8, h, 0.8]} />
            <meshStandardMaterial color="#1a1c20" emissive={gridColor} emissiveIntensity={0.2} transparent opacity={0.8} />
          </mesh>
        );
      })}
    </group>
  );
}

// Floating particles representing pollution density based on AQI
function PollutionParticles({ aqi }) {
  const count = Math.min(aqi * 10, 5000); // Scale particles based on AQI
  const mesh = useRef();
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const particles = useMemo(() => {
    const temp = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 20;
      const y = Math.random() * 5;
      const z = (Math.random() - 0.5) * 20;
      const speed = Math.random() * 0.02 + 0.005;
      temp.push({ x, y, z, speed });
    }
    return temp;
  }, [count]);

  const color = aqi > 200 ? '#ffb4ab' : aqi > 100 ? '#F59E0B' : '#89ceff';

  useFrame(() => {
    if (!mesh.current) return;
    particles.forEach((p, i) => {
      p.x += Math.sin(p.y * 2) * p.speed;
      p.y += p.speed;
      if (p.y > 5) p.y = -1; // reset height
      
      dummy.position.set(p.x, p.y, p.z);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[null, null, count]}>
      <sphereGeometry args={[0.03, 8, 8]} />
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </instancedMesh>
  );
}

export default function CitySimulation3D({ city }) {
  // Mock AQI based on city name length just for varied data
  const mockAqi = city.name.length * 30; 

  return (
    <Canvas camera={{ position: [0, 4, 10], fov: 45 }}>
      <color attach="background" args={['#0c0e12']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#89ceff" />
      
      {/* 3D Scene Elements */}
      <CityGrid aqi={mockAqi} />
      <PollutionParticles aqi={mockAqi} />
      
      {/* Floating 3D Text for City Name */}
      <Text
        position={[0, 4, -5]}
        fontSize={1}
        color={mockAqi > 200 ? '#ffb4ab' : '#89ceff'}
        anchorX="center"
        anchorY="middle"
      >
        {city.name} T-Twin Active
      </Text>

      <OrbitControls autoRotate autoRotateSpeed={0.5} enablePan={false} maxPolarAngle={Math.PI / 2.2} />
      <Environment preset="city" />
    </Canvas>
  );
}
