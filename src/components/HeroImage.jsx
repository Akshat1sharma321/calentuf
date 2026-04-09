import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';

function Particles() {
  const ref = useRef();
  
  useFrame((state, delta) => {
    if(ref.current) {
        ref.current.rotation.x -= delta / 10;
        ref.current.rotation.y -= delta / 15;
    }
  });
  
  const positions = useMemo(() => {
      const pos = new Float32Array(500 * 3);
      for (let i = 0; i < 500 * 3; i++) {
        pos[i] = (Math.random() - 0.5) * 15;
      }
      return pos;
  }, []);

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <points ref={ref}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
        </bufferGeometry>
        <pointsMaterial size={0.06} sizeAttenuation={true} color="#ffffff" transparent opacity={0.6} />
      </points>
    </group>
  );
}

export function HeroImage({ monthName, year }) {
  return (
    <div className="relative h-64 lg:h-96 w-full bg-blue-600 overflow-hidden transform-gpu" 
         style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)" }}>
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-50"
        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?q=80&w=2000&auto=format&fit=crop")' }}
      />
      
      {/* 3D Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
         <Canvas camera={{ position: [0, 0, 5] }}>
            <Particles />
         </Canvas>
      </div>

      {/* Typography */}
      <div className="absolute bottom-8 right-8 text-right text-white">
        <h2 className="text-3xl lg:text-4xl font-light tracking-widest opacity-90">{year}</h2>
        <h1 className="text-5xl lg:text-6xl font-extrabold uppercase tracking-widest">{monthName}</h1>
      </div>
    </div>
  );
}
