'use client';

import { MeshGradient } from '@paper-design/shaders-react';

type Theme = 'gold' | 'red' | 'purple' | 'black';

const themeColors: Record<Theme, string[]> = {
  black:  ['#000000', '#0a0a0a', '#111111', '#0d0d0d', '#1a1a1a'],
  gold:   ['#000000', '#020b12', '#031b2a', '#06394d', '#19c9e8'],
  red:    ['#000000', '#020b12', '#031b2a', '#06394d', '#19c9e8'],
  purple: ['#04030a', '#020b12', '#031b2a', '#06394d', '#19c9e8'],
};

export default function SectionBackground({ theme = 'gold', speed = 0.4 }: { theme?: Theme; speed?: number }) {
  return (
    <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <MeshGradient
        className="w-full h-full"
        colors={themeColors[theme]}
        speed={speed}
      />
    </div>
  );
}
