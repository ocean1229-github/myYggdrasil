'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { useGalaxyStore } from '@/store/galaxyStore';
import GalaxyNode3D from './GalaxyNode3D';
import GalaxyLink3D from './GalaxyLink3D';
import StarField from './StarField';

export default function GalaxyCanvas() {
  const { nodes, links, selectedNodeId, showLabels, showLinks, selectNode } = useGalaxyStore();

  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  return (
    <div className="h-full w-full">
      <Canvas
        camera={{ position: [0, 10, 30], fov: 60 }}
        style={{ background: '#030712' }}
        onClick={() => selectNode(null)}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[10, 20, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} color="#818cf8" />

        <StarField />

        {/* Links */}
        {showLinks &&
          links.map((link) => {
            const source = nodeMap.get(link.source);
            const target = nodeMap.get(link.target);
            if (!source || !target) return null;
            return (
              <GalaxyLink3D key={link.id} link={link} sourceNode={source} targetNode={target} />
            );
          })}

        {/* Nodes */}
        {nodes.map((node) => (
          <GalaxyNode3D
            key={node.id}
            node={node}
            selected={selectedNodeId === node.id}
            showLabel={showLabels}
            onClick={() => selectNode(node.id)}
          />
        ))}

        <OrbitControls
          makeDefault
          enableDamping
          dampingFactor={0.05}
          minDistance={5}
          maxDistance={80}
        />
      </Canvas>
    </div>
  );
}
