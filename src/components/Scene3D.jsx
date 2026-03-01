import { useRef, useEffect, useCallback, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import * as THREE from 'three';
import Monitor from './Monitor';
import Particles from './Particles';

function CameraRig() {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handle = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', handle);
    return () => window.removeEventListener('mousemove', handle);
  }, []);

  useFrame(() => {
    camera.position.x += (mouse.current.x * 0.5 - camera.position.x) * 0.02;
    camera.position.y += (-mouse.current.y * 0.3 + 0.5 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function SceneContent({ onActivate }) {
  return (
    <>
      <color attach="background" args={['#020202']} />
      <fog attach="fog" args={['#020202', 5, 25]} />
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.4} color="#ffffff" />
      <pointLight position={[0, 0, 4]} intensity={0.6} color="#00ff88" distance={10} decay={2} />
      <pointLight position={[-3, 2, 2]} intensity={0.3} color="#00e5ff" distance={8} decay={2} />

      <Monitor onActivate={onActivate} />
      <Particles count={250} />
      <CameraRig />
    </>
  );
}

export default function Scene3D() {
  const navigate = useNavigate();
  const containerRef = useRef();

  const handleActivate = useCallback(() => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => navigate('/terminal'),
      });
    }
  }, [navigate]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%', background: '#020202' }}
    >
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <Suspense fallback={null}>
          <SceneContent onActivate={handleActivate} />
        </Suspense>
      </Canvas>
    </div>
  );
}
