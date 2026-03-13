import { GalaxyNode, GalaxyLink } from '@/types';

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const REPULSION = 500;
const ATTRACTION = 0.01;
const DAMPING = 0.9;
const CENTER_GRAVITY = 0.01;
const MIN_DISTANCE = 1;

function distance(a: Vec3, b: Vec3): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  const dz = a.z - b.z;
  return Math.max(Math.sqrt(dx * dx + dy * dy + dz * dz), MIN_DISTANCE);
}

export function runForceLayout(
  nodes: GalaxyNode[],
  links: GalaxyLink[],
  iterations: number = 100
): GalaxyNode[] {
  const positions = nodes.map((n) => ({ x: n.x, y: n.y, z: n.z }));
  const velocities = nodes.map(() => ({ x: 0, y: 0, z: 0 }));

  const nodeIndex = new Map<string, number>();
  nodes.forEach((n, i) => nodeIndex.set(n.id, i));

  for (let iter = 0; iter < iterations; iter++) {
    // Repulsion between all pairs
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = distance(positions[i], positions[j]);
        const force = REPULSION / (dist * dist);
        const dx = (positions[i].x - positions[j].x) / dist;
        const dy = (positions[i].y - positions[j].y) / dist;
        const dz = (positions[i].z - positions[j].z) / dist;

        velocities[i].x += dx * force;
        velocities[i].y += dy * force;
        velocities[i].z += dz * force;
        velocities[j].x -= dx * force;
        velocities[j].y -= dy * force;
        velocities[j].z -= dz * force;
      }
    }

    // Attraction along links
    for (const link of links) {
      const si = nodeIndex.get(link.source);
      const ti = nodeIndex.get(link.target);
      if (si === undefined || ti === undefined) continue;

      const dist = distance(positions[si], positions[ti]);
      const force = ATTRACTION * dist * link.strength;
      const dx = (positions[ti].x - positions[si].x) / dist;
      const dy = (positions[ti].y - positions[si].y) / dist;
      const dz = (positions[ti].z - positions[si].z) / dist;

      velocities[si].x += dx * force;
      velocities[si].y += dy * force;
      velocities[si].z += dz * force;
      velocities[ti].x -= dx * force;
      velocities[ti].y -= dy * force;
      velocities[ti].z -= dz * force;
    }

    // Center gravity + damping + apply
    for (let i = 0; i < nodes.length; i++) {
      velocities[i].x -= positions[i].x * CENTER_GRAVITY;
      velocities[i].y -= positions[i].y * CENTER_GRAVITY;
      velocities[i].z -= positions[i].z * CENTER_GRAVITY;

      velocities[i].x *= DAMPING;
      velocities[i].y *= DAMPING;
      velocities[i].z *= DAMPING;

      positions[i].x += velocities[i].x;
      positions[i].y += velocities[i].y;
      positions[i].z += velocities[i].z;
    }
  }

  return nodes.map((n, i) => ({
    ...n,
    x: positions[i].x,
    y: positions[i].y,
    z: positions[i].z,
  }));
}
