import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const ORBIT_COLORS = ['#6ab0ff', '#ff7a7a', '#8dff9e', '#ffd76a', '#c792ff', '#6af2e8'];

const Scene: React.FC = () => {
  const frame = useCurrentFrame();

  const knotRotation: [number, number, number] = [
    frame * 0.012,
    frame * 0.02,
    0,
  ];

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[6, 8, 6]} intensity={2.4} />
      <pointLight position={[-8, -4, 4]} intensity={60} color="#6ab0ff" />

      {/* Center piece: torus knot, rotating with the frame */}
      <mesh rotation={knotRotation}>
        <torusKnotGeometry args={[1.05, 0.34, 220, 36]} />
        <meshStandardMaterial color="#ffb454" metalness={0.35} roughness={0.25} />
      </mesh>

      {/* Small spheres orbiting the knot */}
      {ORBIT_COLORS.map((color, i) => {
        const angle = frame * 0.02 + (i * Math.PI * 2) / ORBIT_COLORS.length;
        const x = Math.cos(angle) * 3.1;
        const z = Math.sin(angle) * 3.1;
        const y = Math.sin(frame * 0.05 + i) * 0.45;
        return (
          <mesh key={color} position={[x, y, z]}>
            <sphereGeometry args={[0.3, 32, 32]} />
            <meshStandardMaterial color={color} metalness={0.2} roughness={0.3} />
          </mesh>
        );
      })}
    </>
  );
};

export const ThreeTest: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  const titleOpacity = interpolate(frame, [20, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const progress = interpolate(frame, [0, 149], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = interpolate(frame, [138, 149], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #23355e 0%, #131c38 55%, #0a0f22 100%)',
        fontFamily: '"Noto Sans CJK JP", sans-serif',
        opacity: fadeOut,
      }}
    >
      <ThreeCanvas width={width} height={height} camera={{position: [0, 0.6, 8], fov: 42}}>
        <Scene />
      </ThreeCanvas>

      <div
        style={{
          position: 'absolute',
          left: 90,
          bottom: 84,
          opacity: titleOpacity,
        }}
      >
        <div style={{fontSize: 62, fontWeight: 700, color: '#ffffff', letterSpacing: '0.03em'}}>
          three.js テスト動画
        </div>
        <div style={{marginTop: 14, fontSize: 32, color: '#c8d6f0'}}>
          Remotionの中で3Dを回しています
        </div>
      </div>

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
          style={{height: '100%', width: `${progress * 100}%`, backgroundColor: '#ffb454'}}
        />
      </div>
    </AbsoluteFill>
  );
};
