import React from 'react';
import {
  dataSources, toolOutputs,
  LEFT_ICONS, RIGHT_ICONS, LEFT_PLAY, RIGHT_PLAY,
  LEFT_MERGE, RIGHT_MERGE,
} from './neuralHubData';

/** Build a rounded-corner right-angle path between two points via a vertical midline */
function getPath(x1: number, y1: number, x2: number, y2: number, xMid: number, r = 16): string {
  if (y1 === y2) return `M ${x1} ${y1} L ${x2} ${y2}`;
  const yDir = y2 > y1 ? 1 : -1;
  return `M ${x1} ${y1} L ${xMid - r} ${y1} Q ${xMid} ${y1} ${xMid} ${y1 + r * yDir} L ${xMid} ${y2 - r * yDir} Q ${xMid} ${y2} ${xMid + r} ${y2} L ${x2} ${y2}`;
}

const FlowParticles: React.FC = () => {
  // Left paths: each source → merge node
  const leftPaths = dataSources.map((_, i) => {
    const from = LEFT_ICONS[i];
    return getPath(from.x, from.y, LEFT_MERGE.x, LEFT_MERGE.y, 160);
  });

  // Merge-to-dashboard short connector
  const mergeToCard = `M ${LEFT_MERGE.x} ${LEFT_MERGE.y} L 220 ${LEFT_MERGE.y}`;

  // Dashboard-to-merge short connector (right)
  const cardToMerge = `M 980 ${RIGHT_MERGE.y} L ${RIGHT_MERGE.x} ${RIGHT_MERGE.y}`;

  // Right paths: merge node → each tool
  const rightPaths = toolOutputs.map((_, i) => {
    const to = RIGHT_ICONS[i];
    return getPath(RIGHT_MERGE.x, RIGHT_MERGE.y, to.x, to.y, 1040);
  });

  const allPaths = [...leftPaths, mergeToCard, cardToMerge, ...rightPaths];

  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
      {/* Static dashed lines */}
      <g stroke="rgba(0,0,0,0.2)" strokeWidth={2} strokeDasharray="4 4" fill="none">
        {allPaths.map((d, i) => (
          <path key={`static-${i}`} d={d} />
        ))}
      </g>

      {/* Animated flowing dots */}
      <g
        stroke="rgba(0,0,0,0.5)"
        strokeWidth={2}
        strokeDasharray="4 100"
        fill="none"
        className="animate-flow"
      >
        {allPaths.map((d, i) => (
          <path key={`flow-${i}`} d={d} />
        ))}
      </g>
    </svg>
  );
};

export default FlowParticles;
