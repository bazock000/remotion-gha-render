import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const SkillCheck: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Title springs in from below
  const titleIn = spring({frame, fps, config: {damping: 100, stiffness: 120}});
  const titleY = interpolate(titleIn, [0, 1], [80, 0]);

  // Gentle fade-out at the very end
  const fadeOut = interpolate(frame, [80, 89], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: '#0a0e27',
        fontFamily: '"Noto Sans CJK JP", sans-serif',
        opacity: fadeOut,
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flexDirection: 'column',
        }}
      >
        <div
          style={{
            fontSize: 110,
            fontWeight: 700,
            color: '#ffffff',
            letterSpacing: '0.04em',
            opacity: titleIn,
            transform: `translateY(${titleY}px)`,
          }}
        >
          スキル動作確認
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};