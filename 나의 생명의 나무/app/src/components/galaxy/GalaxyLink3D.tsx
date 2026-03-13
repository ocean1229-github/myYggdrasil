'use client';

import { memo, useMemo } from 'react';
import { Line } from '@react-three/drei';
import { GalaxyNode, GalaxyLink, LINK_COLORS } from '@/types';

interface Props {
  link: GalaxyLink;
  sourceNode: GalaxyNode;
  targetNode: GalaxyNode;
}

function GalaxyLink3DInner({ link, sourceNode, targetNode }: Props) {
  const color = LINK_COLORS[link.type];

  const points = useMemo(
    () => [
      [sourceNode.x, sourceNode.y, sourceNode.z] as [number, number, number],
      [targetNode.x, targetNode.y, targetNode.z] as [number, number, number],
    ],
    [sourceNode.x, sourceNode.y, sourceNode.z, targetNode.x, targetNode.y, targetNode.z]
  );

  return (
    <Line
      points={points}
      color={color}
      lineWidth={link.strength * 2}
      transparent
      opacity={0.4}
    />
  );
}

export default memo(GalaxyLink3DInner);
