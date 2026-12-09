import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

export const TestVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // Title springs in from below
  const titleIn = spring({frame, fps, config: {damping: 100, stiffness: 120}});
  const titleY = interpolate(titleIn, [0, 1], [80, 0]);

  // Subtitle fades in a little later
  const subOpacity = interpolate(frame, [25, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subY = interpolate(frame, [25, 45], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Accent bar grows
  const barScale = spring({
    frame: frame - 15,
    fps,
    config: {damping: 200},
  });

  // Progress line across the whole clip
  const progress = interpolate(frame, [0, 149], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle fade-out at the very end
  const fadeOut = interpolate(frame, [138, 149], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(135deg, #0f1226 0%, #1d2a52 55%, #274b73 100%)',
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
            width: 120,
            height: 8,
            borderRadius: 4,
            backgroundColor: '#ffb454',
            transform: `scaleX(${barScale})`,
            marginBottom: 48,
          }}
        />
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
          Remotion テスト動画
        </div>
        <div
          style={{
            marginTop: 36,
            fontSize: 44,
            color: '#c8d6f0',
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          Reactで動画が作れるか、試しています
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          left: 0,
          bottom: 0,
          height: 10,
          width: '100%',
          backgroundColor: 'rgba(255,255,255,0.15)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            backgroundColor: '#ffb454',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
