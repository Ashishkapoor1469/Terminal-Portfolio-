import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';

export default function Monitor({ onActivate }) {
  const group = useRef();
  const screenRef = useRef();
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  useFrame((state) => {
    if (!group.current) return;
    const t = state.clock.elapsedTime;
    group.current.position.y = Math.sin(t * 0.5) * 0.15;
    group.current.rotation.y = Math.sin(t * 0.2) * 0.08;

    if (screenRef.current) {
      const targetEmissive = hovered ? 0.25 : 0.1;
      screenRef.current.material.emissiveIntensity +=
        (targetEmissive - screenRef.current.material.emissiveIntensity) * 0.05;
    }
  });

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);
    onActivate?.();
  };

  return (
    <group ref={group}>
      {/* Monitor body */}
      <RoundedBox
        args={[4.2, 2.8, 0.2]}
        radius={0.08}
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color="#111111"
          metalness={0.8}
          roughness={0.2}
        />
      </RoundedBox>

      {/* Screen */}
      <mesh
        ref={screenRef}
        position={[0, 0, 0.11]}
        onClick={handleClick}
        onPointerEnter={() => {
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerLeave={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <planeGeometry args={[3.8, 2.4]} />
        <meshStandardMaterial
          color="#050a05"
          emissive="#00ff88"
          emissiveIntensity={0.1}
          metalness={0.1}
          roughness={0.9}
        />
      </mesh>

      {/* Bezel glow */}
      <mesh position={[0, 0, 0.105]}>
        <planeGeometry args={[4.0, 2.6]} />
        <meshBasicMaterial
          color="#00ff88"
          transparent
          opacity={0.02}
        />
      </mesh>

      {/* Stand neck */}
      <mesh position={[0, -1.7, 0]}>
        <boxGeometry args={[0.3, 0.8, 0.15]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Stand base */}
      <mesh position={[0, -2.15, 0.05]} rotation={[-0.1, 0, 0]}>
        <boxGeometry args={[1.5, 0.06, 0.7]} />
        <meshStandardMaterial color="#111111" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Screen text — uses default troika font (no external URL) */}
      <Text
        position={[0, 0.3, 0.12]}
        fontSize={0.18}
        color="#00ff88"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.4}
      >
        {'> CLICK TO INITIALIZE'}
      </Text>
      <Text
        position={[0, -0.1, 0.12]}
        fontSize={0.1}
        color="#4a7a5a"
        anchorX="center"
        anchorY="middle"
        maxWidth={3.4}
      >
        {'AI TERMINAL PORTFOLIO v2.0'}
      </Text>

      {/* Indicator LED */}
      <mesh position={[1.7, -1.25, 0.11]}>
        <sphereGeometry args={[0.03, 16, 16]} />
        <meshStandardMaterial
          color="#00ff88"
          emissive="#00ff88"
          emissiveIntensity={2}
        />
      </mesh>
    </group>
  );
}
