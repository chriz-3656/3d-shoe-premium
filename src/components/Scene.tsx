'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, ContactShadows, PresentationControls, Sparkles } from '@react-three/drei';
import { Suspense } from 'react';
import { ShoeModel } from './ShoeModel';
import { ShoeModelLQ } from './ShoeModelLQ';


export default function Scene() {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#000000']} />
        
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} color="#ffffff" castShadow />
        <spotLight position={[-10, 10, -10]} intensity={2} color="#ff0000" angle={0.3} penumbra={1} castShadow />
        <spotLight position={[0, -10, 0]} intensity={0.5} color="#d90429" />

        <Suspense fallback={<ShoeModelLQ position={[0, -1, 0]} scale={1.2} />}>
          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 3, Math.PI / 3]}
            azimuth={[-Math.PI / 1.4, Math.PI / 2]}
          >
            <ShoeModel position={[0, -1, 0]} scale={1.2} />
          </PresentationControls>

          <ContactShadows position={[0, -1.5, 0]} opacity={0.7} scale={20} blur={2} far={4.5} />
          
          <Environment preset="city" environmentIntensity={0.5} />
          
          <Sparkles count={40} scale={12} size={1.5} speed={0.2} opacity={0.05} color="#ff0000" />
        </Suspense>

      </Canvas>
    </div>
  );
}
