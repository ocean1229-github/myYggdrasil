'use client';

import { useRef, useState, memo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { GalaxyNode, NODE_COLORS } from '@/types';

interface Props {
  node: GalaxyNode;
  selected: boolean;
  showLabel: boolean;
  onClick: () => void;
}

function GalaxyNode3DInner({ node, selected, showLabel, onClick }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const color = NODE_COLORS[node.type];
  const baseScale = selected ? 1.4 : hovered ? 1.2 : 1;

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.position.y = node.y + Math.sin(t * 0.5 + node.x) * 0.15;
      meshRef.current.scale.setScalar(baseScale);
    }
  });

  return (
    <group position={[node.x, node.y, node.z]}>
      {/* Glow */}
      <mesh>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={selected ? 0.15 : 0.08} />
      </mesh>

      {/* Core sphere */}
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'default';
        }}
      >
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.8 : hovered ? 0.5 : 0.3}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>

      {/* Label */}
      {(showLabel || hovered || selected) && (
        <Html center distanceFactor={15} style={{ pointerEvents: 'none' }}>
          <div
            className={`whitespace-nowrap rounded-md px-2 py-1 text-xs font-medium ${
              selected
                ? 'bg-indigo-600 text-white shadow-lg'
                : 'bg-slate-800/90 text-slate-200 backdrop-blur-sm'
            }`}
          >
            {node.name}
          </div>
        </Html>
      )}
    </group>
  );
}

export default memo(GalaxyNode3DInner);
