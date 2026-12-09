import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

const NAVY = '#10263d';
const ORANGE = '#f29a38';
const CYAN = '#8ed7df';
const FONT = '"Noto Sans CJK JP", sans-serif';

const useFade = (start: number, end: number, outStart?: number, outEnd?: number) => {
  const frame = useCurrentFrame();
  const inO = interpolate(frame, [start, end], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  if (outStart === undefined || outEnd === undefined) return inO;
  const outO = interpolate(frame, [outStart, outEnd], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return Math.min(inO, outO);
};

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 100, stiffness: 110}});
  const y = interpolate(s, [0, 1], [70, 0]);
  const subO = useFade(28, 48);
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: NAVY}}>
      <Img src={staticFile('eyecatch.png')} style={{width: '100%', height: '100%', objectFit: 'cover', opacity: 0.32}} />
      <AbsoluteFill style={{background: 'linear-gradient(120deg, rgba(12,29,48,0.92), rgba(18,53,80,0.78))', justifyContent: 'center', padding: '0 140px'}}>
        <div style={{color: CYAN, fontSize: 34, fontWeight: 700, letterSpacing: '0.18em', opacity: s}}>AI × BLOG AUTOMATION</div>
        <div style={{marginTop: 28, color: '#fff', fontSize: 92, fontWeight: 800, lineHeight: 1.35, opacity: s, transform: `translateY(${y}px)`}}>
          無料のAIだけで<br />ブログ記事を作る<br />仕組みを作ってみた
        </div>
        <div style={{marginTop: 36, color: '#d6e4ed', fontSize: 40, opacity: subO}}>荒木茂今日のニュース ｜ 2026年12月2日</div>
        <div style={{marginTop: 28, width: 160, height: 8, borderRadius: 4, backgroundColor: ORANGE, transform: `scaleX(${s})`, transformOrigin: 'left'}} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: frame - 8, fps, config: {damping: 90, stiffness: 120}});
  const o2 = useFade(45, 70);
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: 'linear-gradient(135deg,#0f1226,#1d2a52 55%,#274b73)', justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 160px'}}>
      <div style={{color: ORANGE, fontSize: 38, fontWeight: 700, letterSpacing: '0.12em', opacity: s}}>POINT 01</div>
      <div style={{marginTop: 30, color: '#fff', fontSize: 96, fontWeight: 800, lineHeight: 1.4, opacity: s, transform: `scale(${interpolate(s, [0, 1], [0.92, 1])})`}}>
        プログラミング初心者でも、<br />勉強なしで作れた
      </div>
      <div style={{marginTop: 36, color: '#c8d6f0', fontSize: 42, lineHeight: 1.6, opacity: o2}}>コードの経験はほとんどなし。<br />それでもAIを使えば、自動で記事を作る流れが作れた。</div>
    </AbsoluteFill>
  );
};

const phases = [
  {no: '01–04', title: '企画', items: 'テーマ決定・リサーチ\n企画書・承認'},
  {no: '05–08', title: '執筆', items: '執筆・編集\n事実確認・SEO'},
  {no: '09–10', title: '仕上げ', items: 'アイキャッチ\n下書き登録'},
  {no: '11–12', title: '公開判断', items: '最終確認\n公開は人間'},
];

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const headO = useFade(0, 20);
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: '#f3f6f9', justifyContent: 'center', padding: '0 110px'}}>
      <div style={{color: NAVY, fontSize: 40, fontWeight: 700, letterSpacing: '0.1em', opacity: headO}}>POINT 02</div>
      <div style={{marginTop: 16, color: NAVY, fontSize: 76, fontWeight: 800, opacity: headO}}>全体像は、全12工程</div>
      <div style={{marginTop: 14, color: '#5d6b7a', fontSize: 36, opacity: headO}}>失敗しても、失敗した工程だけやり直せる</div>
      <div style={{display: 'flex', gap: 24, marginTop: 54}}>
        {phases.map((p, i) => {
          const s = spring({frame: frame - 25 - i * 18, fps, config: {damping: 120, stiffness: 140}});
          return (
            <div key={p.title} style={{flex: 1, backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #dce4eb', opacity: s, transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px)`}}>
              <div style={{backgroundColor: NAVY, color: '#fff', padding: '22px 24px'}}>
                <div style={{color: CYAN, fontSize: 24, fontWeight: 700}}>STEP {p.no}</div>
                <div style={{fontSize: 44, fontWeight: 800, marginTop: 6}}>{p.title}</div>
              </div>
              <div style={{padding: '24px', color: '#29465b', fontSize: 32, lineHeight: 1.55, whiteSpace: 'pre-line'}}>{p.items}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const points = [
  {big: '上限 0円', small: '無料のみ。課金への\n自動切替はしない'},
  {big: '下書きまで自動', small: '企画から執筆、\nはてなブログ登録まで'},
  {big: '公開は人間', small: '最終確認と公開判断は\n人が行う'},
];

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const headO = useFade(0, 20);
  return (
    <AbsoluteFill style={{fontFamily: FONT, background: 'linear-gradient(132deg,#0c1d30,#123550 58%,#0d263d)', justifyContent: 'center', padding: '0 110px'}}>
      <div style={{color: CYAN, fontSize: 40, fontWeight: 700, letterSpacing: '0.1em', opacity: headO}}>POINT 03</div>
      <div style={{marginTop: 16, color: '#fff', fontSize: 76, fontWeight: 800, opacity: headO}}>続けられるための、3つの決め方</div>
      <div style={{display: 'flex', gap: 24, marginTop: 54}}>
        {points.map((p, i) => {
          const s = spring({frame: frame - 25 - i * 20, fps, config: {damping: 120, stiffness: 140}});
          return (
            <div key={p.big} style={{flex: 1, backgroundColor: 'rgba(255,255,255,0.97)', borderRadius: 20, padding: '36px 30px', borderTop: `10px solid ${ORANGE}`, opacity: s, transform: `translateY(${interpolate(s, [0, 1], [50, 0])}px)`}}>
              <div style={{color: NAVY, fontSize: 52, fontWeight: 800, lineHeight: 1.3}}>{p.big}</div>
              <div style={{marginTop: 18, color: '#5d6b7a', fontSize: 34, lineHeight: 1.55, whiteSpace: 'pre-line'}}>{p.small}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame, fps, config: {damping: 100, stiffness: 110}});
  const o2 = useFade(35, 58);
  return (
    <AbsoluteFill style={{fontFamily: FONT, backgroundColor: NAVY, justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: '0 140px'}}>
      <Img src={staticFile('eyecatch.png')} style={{width: 760, height: 399, objectFit: 'cover', borderRadius: 24, opacity: s, boxShadow: '0 24px 60px rgba(0,0,0,0.4)'}} />
      <div style={{marginTop: 44, color: '#fff', fontSize: 64, fontWeight: 800, lineHeight: 1.4, opacity: s}}>記事の全文はブログで</div>
      <div style={{marginTop: 22, color: CYAN, fontSize: 36, opacity: o2}}>arakisigerunews.hateblo.jp</div>
      <div style={{marginTop: 10, color: '#d6e4ed', fontSize: 30, opacity: o2}}>/entry/2026/12/02/204243</div>
      <div style={{marginTop: 30, backgroundColor: ORANGE, color: '#fff', fontSize: 34, fontWeight: 700, padding: '14px 42px', borderRadius: 999, opacity: o2}}>荒木茂今日のニュース</div>
    </AbsoluteFill>
  );
};

export const BlogIntro: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: NAVY}}>
      <Sequence from={0} durationInFrames={150}><Scene1 /></Sequence>
      <Sequence from={150} durationInFrames={180}><Scene2 /></Sequence>
      <Sequence from={330} durationInFrames={210}><Scene3 /></Sequence>
      <Sequence from={540} durationInFrames={180}><Scene4 /></Sequence>
      <Sequence from={720} durationInFrames={180}><Scene5 /></Sequence>
    </AbsoluteFill>
  );
};
