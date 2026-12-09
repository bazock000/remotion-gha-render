import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * Grok Build 紹介動画 V2（縦型 1080x1920 / 30fps / 1470フレーム）
 * 仕様: ~/workspace/grok-build-video/PLAN2.md
 * - 少ない文字数・大きい表示（最小 36px / 全線幅 3px 以上）
 * - ハードカットを廃した連続フロー＆カメラモーション
 * - フォントはシステムの 'Noto Sans JP' のみ使用（Webフォント不使用）
 * - 効果音なし（BGM とナレーションのみ）
 */

const BG_TOP = '#050812';
const BG_MID = '#0A1226';
const BG_BOT = '#060A16';

const TEXT_MAIN = '#F8FAFC';
const TEXT_SUB = '#CBD5E1';
const TEXT_MUTED = '#94A3B8';

const CYAN = '#38BDF8';
const BLUE = '#3B82F6';
const EMERALD = '#34D399';
const AMBER = '#FBBF24';

const FONT = "'Noto Sans JP', sans-serif";
const SPRING_SMOOTH = {damping: 18, stiffness: 120, mass: 0.9};

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

const fadeIn = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const fadeOut = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

const slideUp = (frame: number, start: number, end: number, dist = 36) =>
  interpolate(frame, [start, end], [dist, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

const drawProgress = (frame: number, start: number, end: number) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

/* ---------------- 共通：持続空間キャンバス（背景グリッド＋オーラ） ---------------- */

const PersistentBackdrop: React.FC = () => {
  const frame = useCurrentFrame();

  // チャプター進行に合わせて空間のアクセント色相をなめらかに遷移
  const cyanWeight = interpolate(
    frame,
    [0, 680, 720, 1120, 1160, 1320],
    [1, 1, 0.15, 0.15, 0.85, 0.85],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const emeraldWeight = interpolate(
    frame,
    [680, 720, 865, 905, 1120, 1160],
    [0.08, 0.95, 0.95, 0.1, 0.25, 0.45],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );
  const amberWeight = interpolate(
    frame,
    [860, 900, 1110, 1150],
    [0, 0.9, 0.9, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

  // 背景オーラの緩やかな呼吸・漂い
  const auraY = interpolate(frame, [0, 1469], [780, 940]);
  const gridShiftY = (frame * 0.35) % 120;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, ${BG_TOP} 0%, ${BG_MID} 52%, ${BG_BOT} 100%)`,
        overflow: 'hidden',
      }}
    >
      {/* 緩やかに流れる建築グリッド（すべての線幅 3px） */}
      <svg
        width={1080}
        height={1920}
        style={{position: 'absolute', inset: 0, opacity: 0.065}}
      >
        {[180, 360, 540, 720, 900].map((x) => (
          <line
            key={`gx-${x}`}
            x1={x}
            y1={0}
            x2={x}
            y2={1920}
            stroke={CYAN}
            strokeWidth={3}
          />
        ))}
        {Array.from({length: 18}).map((_, idx) => {
          const y = idx * 120 - 120 + gridShiftY;
          return (
            <line
              key={`gy-${idx}`}
              x1={0}
              y1={y}
              x2={1080}
              y2={y}
              stroke={BLUE}
              strokeWidth={3}
            />
          );
        })}
      </svg>

      {/* シアン／ブルー系ラジアルオーラ */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 480,
          top: auraY - 480,
          width: 960,
          height: 960,
          borderRadius: '50%',
          opacity: cyanWeight,
          background:
            'radial-gradient(circle, rgba(56,189,248,0.16) 0%, rgba(59,130,246,0.06) 45%, rgba(5,8,18,0) 72%)',
        }}
      />

      {/* エメラルド系ラジアルオーラ */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 480,
          top: 860 - 480,
          width: 960,
          height: 960,
          borderRadius: '50%',
          opacity: emeraldWeight,
          background:
            'radial-gradient(circle, rgba(52,211,153,0.16) 0%, rgba(52,211,153,0.04) 50%, rgba(5,8,18,0) 72%)',
        }}
      />

      {/* アンバー系ラジアルオーラ */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 460,
          top: 880 - 460,
          width: 920,
          height: 920,
          borderRadius: '50%',
          opacity: amberWeight,
          background:
            'radial-gradient(circle, rgba(251,191,36,0.14) 0%, rgba(251,191,36,0.04) 48%, rgba(5,8,18,0) 72%)',
        }}
      />

      {/* 上端セーフエリア付近の連続プログレスライン（本編 0..43s） */}
      {frame < 1290 && (
        <svg
          width={1080}
          height={20}
          style={{position: 'absolute', top: 132, left: 0}}
        >
          <line
            x1={72}
            y1={10}
            x2={1008}
            y2={10}
            stroke="rgba(148,163,184,0.22)"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <line
            x1={72}
            y1={10}
            x2={72 + 936 * clamp01(frame / 1290)}
            y2={10}
            stroke={
              amberWeight > 0.5
                ? AMBER
                : emeraldWeight > 0.6
                  ? EMERALD
                  : CYAN
            }
            strokeWidth={5}
            strokeLinecap="round"
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- Ch.1: フック (f0-101, 実質 0..3.0s) ---------------- */

const Chapter1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // カメラ：ゆっくりズームイン
  const camScale = interpolate(frame, [0, 95], [1.0, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(frame, [0, 95], [14, -12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cursorO = fadeIn(frame, 0, 12);
  const cursorY = slideUp(frame, 0, 14, 30);

  const strikeProg = drawProgress(frame, 14, 30);
  const arrowProg = drawProgress(frame, 18, 36);

  const grokSpring = spring({
    frame: frame - 24,
    fps,
    config: SPRING_SMOOTH,
  });
  const grokScale = interpolate(grokSpring, [0, 1], [0.84, 1]);
  const grokO = fadeIn(frame, 22, 34);

  const qO = fadeIn(frame, 36, 50);
  const qY = slideUp(frame, 36, 52, 32);

  // Ch.2 への連続遷移（上昇＋フェードアウト）
  const exitO = fadeOut(frame, 84, 101);
  const exitY = interpolate(frame, [84, 101], [0, -48], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: exitO,
        transform: `translateY(${camY + exitY}px) scale(${camScale})`,
      }}
    >
      {/* 旧名：Cursor */}
      <div
        style={{
          position: 'absolute',
          top: 500,
          left: 72,
          width: 936,
          textAlign: 'center',
          opacity: cursorO,
          transform: `translateY(${cursorY}px)`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            position: 'relative',
            fontSize: 96,
            fontWeight: 800,
            color: TEXT_MUTED,
            letterSpacing: '-0.02em',
          }}
        >
          Cursor
          {/* 左→右に伸びる取り消し線（6px） */}
          <svg
            width={360}
            height={16}
            style={{
              position: 'absolute',
              left: '50%',
              top: '54%',
              transform: 'translate(-50%, -50%)',
              overflow: 'visible',
            }}
          >
            <line
              x1={0}
              y1={8}
              x2={360 * strikeProg}
              y2={8}
              stroke="#64748B"
              strokeWidth={6}
              strokeLinecap="round"
            />
          </svg>
        </span>
      </div>

      {/* 縦に伸びるシアン変換ライン＋矢印 */}
      <svg
        width={120}
        height={210}
        style={{
          position: 'absolute',
          left: 540 - 60,
          top: 635,
          overflow: 'visible',
        }}
      >
        <line
          x1={60}
          y1={0}
          x2={60}
          y2={175 * arrowProg}
          stroke={CYAN}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {arrowProg > 0.72 && (
          <polyline
            points="36,152 60,180 84,152"
            fill="none"
            stroke={CYAN}
            strokeWidth={6}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={interpolate(arrowProg, [0.72, 1], [0, 1])}
          />
        )}
      </svg>

      {/* 新名：Grok Build */}
      <div
        style={{
          position: 'absolute',
          top: 845,
          left: 72,
          width: 936,
          textAlign: 'center',
          opacity: grokO,
          transform: `scale(${grokScale})`,
        }}
      >
        <div
          style={{
            fontSize: 108,
            fontWeight: 900,
            color: TEXT_MAIN,
            letterSpacing: '-0.02em',
            textShadow: '0 0 48px rgba(56,189,248,0.45)',
          }}
        >
          Grok Build
        </div>
      </div>

      {/* 下部ショート疑問 */}
      <div
        style={{
          position: 'absolute',
          top: 1110,
          left: 72,
          width: 936,
          textAlign: 'center',
          opacity: qO,
          transform: `translateY(${qY}px)`,
        }}
      >
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            color: CYAN,
            letterSpacing: '0.02em',
          }}
        >
          何が変わる？
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Ch.2: 結論と経緯 (f84-359, 実質 3.0..11.5s) ---------------- */

const PRODUCTS: Array<{name: string; highlight?: boolean; tag?: string}> = [
  {name: 'Grok'},
  {name: 'Grok Build', highlight: true, tag: '旧 Cursor'},
  {name: 'Grok Bot'},
  {name: 'Grok API'},
  {name: 'Grok Origin'},
];

const Chapter2ConclusionTimeline: React.FC = () => {
  const frame = useCurrentFrame();

  const enterO = fadeIn(frame, 0, 16);
  const exitO = fadeOut(frame, 256, 275);
  const exitY = interpolate(frame, [256, 275], [0, -40], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  // カメラ：ゆっくり引きながら縦パン
  const camScale = interpolate(frame, [0, 265], [1.05, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(frame, [0, 265], [24, -18], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const barProg = drawProgress(frame, 4, 24);
  const headlineO = fadeIn(frame, 8, 22);
  const headlineY = slideUp(frame, 8, 24, 28);
  const subO = fadeIn(frame, 22, 38);

  // タイムライン描画
  const tlLineProg = drawProgress(frame, 48, 102);
  const node1O = fadeIn(frame, 52, 66);
  const node2O = fadeIn(frame, 92, 108);

  // 5製品分岐図解
  const spineProg = drawProgress(frame, 108, 170);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: enterO * exitO,
        transform: `translateY(${camY + exitY}px) scale(${camScale})`,
      }}
    >
      {/* 上部：結論（カード枠ではなく縦ライン＋大文字） */}
      <div
        style={{
          position: 'absolute',
          top: 215,
          left: 84,
          width: 912,
        }}
      >
        {/* 縦アクセントバー */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 8,
            width: 8,
            height: 248 * barProg,
            backgroundColor: EMERALD,
            borderRadius: 4,
          }}
        />
        <div
          style={{
            paddingLeft: 34,
            opacity: headlineO,
            transform: `translateY(${headlineY}px)`,
          }}
        >
          <div
            style={{
              fontSize: 80,
              fontWeight: 900,
              color: TEXT_MAIN,
              lineHeight: 1.18,
              letterSpacing: '-0.02em',
            }}
          >
            使えなくなる
            <br />
            話ではない
          </div>
          <div
            style={{
              marginTop: 18,
              fontSize: 48,
              fontWeight: 700,
              color: EMERALD,
              opacity: subO,
            }}
          >
            中核体験は従来どおり
          </div>
        </div>
      </div>

      {/* 中段：ラインが伸びるタイムライン図解 */}
      <div
        style={{
          position: 'absolute',
          top: 560,
          left: 72,
          width: 936,
          height: 200,
        }}
      >
        <svg width={936} height={200} style={{overflow: 'visible'}}>
          {/* 背景ガイドライン */}
          <line
            x1={110}
            y1={96}
            x2={826}
            y2={96}
            stroke="rgba(148,163,184,0.22)"
            strokeWidth={5}
            strokeLinecap="round"
          />
          {/* 伸びるメインライン */}
          <line
            x1={110}
            y1={96}
            x2={110 + 716 * tlLineProg}
            y2={96}
            stroke={CYAN}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* ノード1：2026.8 */}
          <circle
            cx={220}
            cy={96}
            r={18}
            fill={BG_MID}
            stroke={CYAN}
            strokeWidth={5}
            opacity={node1O}
          />
          {/* ノード2：11.30 */}
          <circle
            cx={716}
            cy={96}
            r={18}
            fill={BG_MID}
            stroke={CYAN}
            strokeWidth={5}
            opacity={node2O}
          />
        </svg>

        {/* ノード1 ラベル */}
        <div
          style={{
            position: 'absolute',
            left: 110,
            top: 8,
            width: 360,
            opacity: node1O,
          }}
        >
          <div style={{fontSize: 40, fontWeight: 800, color: CYAN}}>2026.8</div>
          <div
            style={{
              marginTop: 72,
              fontSize: 44,
              fontWeight: 700,
              color: TEXT_SUB,
            }}
          >
            買収完了
          </div>
        </div>

        {/* ノード2 ラベル */}
        <div
          style={{
            position: 'absolute',
            left: 606,
            top: 8,
            width: 330,
            opacity: node2O,
          }}
        >
          <div style={{fontSize: 40, fontWeight: 800, color: CYAN}}>11.30</div>
          <div
            style={{
              marginTop: 72,
              fontSize: 44,
              fontWeight: 700,
              color: TEXT_MAIN,
            }}
          >
            公式発表
          </div>
        </div>
      </div>

      {/* 下段：5製品群の分岐ライン図解 */}
      <div
        style={{
          position: 'absolute',
          top: 830,
          left: 72,
          width: 936,
          height: 760,
        }}
      >
        <svg width={936} height={760} style={{overflow: 'visible'}}>
          {/* 縦の幹線 */}
          <line
            x1={92}
            y1={20}
            x2={92}
            y2={20 + 610 * spineProg}
            stroke={BLUE}
            strokeWidth={4}
            strokeLinecap="round"
          />
          {PRODUCTS.map((p, idx) => {
            const y = 76 + idx * 140;
            const branchStart = 114 + idx * 12;
            const bProg = drawProgress(frame, branchStart, branchStart + 18);
            return (
              <g key={p.name}>
                <line
                  x1={92}
                  y1={y}
                  x2={92 + 96 * bProg}
                  y2={y}
                  stroke={p.highlight ? CYAN : 'rgba(148,163,184,0.45)'}
                  strokeWidth={p.highlight ? 6 : 4}
                  strokeLinecap="round"
                />
                <circle
                  cx={194}
                  cy={y}
                  r={p.highlight ? 12 : 8}
                  fill={p.highlight ? CYAN : TEXT_MUTED}
                  opacity={bProg}
                />
              </g>
            );
          })}
        </svg>

        {PRODUCTS.map((p, idx) => {
          const y = 76 + idx * 140;
          const itemStart = 120 + idx * 12;
          const itemO = fadeIn(frame, itemStart, itemStart + 14);
          const itemX = interpolate(frame, [itemStart, itemStart + 16], [-20, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
          // Grok Build の軽い強調スケール
          const hiPulse =
            p.highlight && frame >= 185
              ? interpolate(frame, [185, 200, 215], [1, 1.05, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                })
              : 1;

          return (
            <div
              key={p.name}
              style={{
                position: 'absolute',
                left: 232,
                top: y - (p.highlight ? 44 : 30),
                display: 'flex',
                alignItems: 'center',
                gap: 24,
                opacity: itemO,
                transform: `translateX(${itemX}px) scale(${hiPulse})`,
                transformOrigin: 'left center',
              }}
            >
              <span
                style={{
                  fontSize: p.highlight ? 64 : 44,
                  fontWeight: p.highlight ? 900 : 700,
                  color: p.highlight ? CYAN : TEXT_SUB,
                  textShadow: p.highlight
                    ? '0 0 36px rgba(56,189,248,0.4)'
                    : 'none',
                }}
              >
                {p.name}
              </span>
              {p.tag && (
                <span
                  style={{
                    fontSize: 36,
                    fontWeight: 700,
                    color: TEXT_MAIN,
                    border: `3px solid ${CYAN}`,
                    borderRadius: 999,
                    padding: '6px 22px',
                    backgroundColor: 'rgba(56,189,248,0.14)',
                  }}
                >
                  {p.tag}
                </span>
              )}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Ch.3: 変わること (f338-717, 実質 11.5..23.5s) ---------------- */

const Chapter3Changes: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // f345 = lf 7, 以降 120f (4秒) ごとに3つのキーワードを大きく提示
  const enterO = fadeIn(frame, 0, 14);
  const exitO = fadeOut(frame, 362, 379);

  // カメラ：3ビートに合わせて緩やかに横パン＋各ビートで微ズーム
  const camX = interpolate(frame, [0, 125, 245, 370], [18, 4, -10, -22], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const beatLocal =
    frame < 127 ? frame : frame < 247 ? frame - 120 : frame - 240;
  const camScale = interpolate(beatLocal, [0, 120], [0.98, 1.035], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const activeBeat = frame < 127 ? 0 : frame < 247 ? 1 : 2;
  const trackProgress = interpolate(frame, [7, 127, 247], [0, 0.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  // Beat 1: lf 0..130
  const b1O = fadeIn(frame, 4, 16) * fadeOut(frame, 118, 132);
  const b1Y = slideUp(frame, 4, 20, 36);
  const b1TermProg = drawProgress(frame, 14, 40);

  // Beat 2: lf 120..252
  const b2O = fadeIn(frame, 122, 134) * fadeOut(frame, 238, 252);
  const b2Y = slideUp(frame, 122, 138, 36);
  const gaugeProg = drawProgress(frame, 136, 186);
  const gaugeArcLen = Math.PI * 150; // 半円半径 150
  const multSpring = spring({frame: frame - 148, fps, config: SPRING_SMOOTH});
  const multScale = interpolate(multSpring, [0, 1], [0.8, 1]);

  // Beat 3: lf 240..379
  const b3O = fadeIn(frame, 242, 254);
  const b3Y = slideUp(frame, 242, 258, 36);
  const mStrikeProg = drawProgress(frame, 256, 274);
  const mArrowProg = drawProgress(frame, 266, 286);
  const buildSpring = spring({frame: frame - 278, fps, config: SPRING_SMOOTH});
  const buildScale = interpolate(buildSpring, [0, 1], [0.85, 1]);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: enterO * exitO,
        transform: `translateX(${camX}px) scale(${camScale})`,
      }}
    >
      {/* 共通ヘッダ＋プログレス番号 (01 - 02 - 03) */}
      <div
        style={{
          position: 'absolute',
          top: 210,
          left: 72,
          width: 936,
        }}
      >
        <div
          style={{
            fontSize: 80,
            fontWeight: 900,
            color: TEXT_MAIN,
            letterSpacing: '-0.02em',
          }}
        >
          変わること
        </div>

        {/* 01 — 02 — 03 トラック */}
        <div
          style={{
            position: 'relative',
            marginTop: 34,
            height: 70,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <svg
            width={936}
            height={16}
            style={{position: 'absolute', left: 0, top: 27}}
          >
            <line
              x1={72}
              y1={8}
              x2={864}
              y2={8}
              stroke="rgba(148,163,184,0.25)"
              strokeWidth={4}
              strokeLinecap="round"
            />
            <line
              x1={72}
              y1={8}
              x2={72 + 792 * trackProgress}
              y2={8}
              stroke={CYAN}
              strokeWidth={5}
              strokeLinecap="round"
            />
          </svg>
          {['01', '02', '03'].map((num, idx) => {
            const isActive = activeBeat === idx;
            const isPassed = activeBeat > idx;
            return (
              <div
                key={num}
                style={{
                  zIndex: 1,
                  backgroundColor: isActive ? '#0B233D' : BG_MID,
                  border: `4px solid ${isActive || isPassed ? CYAN : '#334155'}`,
                  borderRadius: 999,
                  padding: '6px 26px',
                  fontSize: 40,
                  fontWeight: 800,
                  color: isActive ? CYAN : isPassed ? TEXT_MAIN : TEXT_MUTED,
                }}
              >
                {num}
              </div>
            );
          })}
        </div>
      </div>

      {/* Beat 01: 製品名 & TUI */}
      {frame < 136 && (
        <div
          style={{
            position: 'absolute',
            top: 490,
            left: 72,
            width: 936,
            opacity: b1O,
            transform: `translateY(${b1Y}px)`,
          }}
        >
          <div style={{fontSize: 48, fontWeight: 800, color: CYAN}}>製品名</div>

          {/* ターミナル記号の描画アクセント */}
          <svg
            width={160}
            height={96}
            style={{marginTop: 36, overflow: 'visible'}}
          >
            <rect
              x={4}
              y={4}
              width={148}
              height={88}
              rx={16}
              fill="none"
              stroke={CYAN}
              strokeWidth={5}
              strokeDasharray={460}
              strokeDashoffset={460 * (1 - b1TermProg)}
            />
            <polyline
              points="34,32 58,48 34,64"
              fill="none"
              stroke={CYAN}
              strokeWidth={6}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={b1TermProg}
            />
            <line
              x1={74}
              y1={64}
              x2={114}
              y2={64}
              stroke={TEXT_MAIN}
              strokeWidth={6}
              strokeLinecap="round"
              opacity={b1TermProg}
            />
          </svg>

          <div
            style={{
              marginTop: 40,
              fontSize: 100,
              fontWeight: 900,
              color: TEXT_MAIN,
              letterSpacing: '-0.02em',
              textShadow: '0 0 42px rgba(56,189,248,0.35)',
            }}
          >
            Grok Build
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 58,
              fontWeight: 800,
              color: CYAN,
            }}
          >
            + Grok Build TUI
          </div>

          <div
            style={{
              marginTop: 72,
              borderLeft: `6px solid ${CYAN}`,
              paddingLeft: 26,
              fontSize: 38,
              fontWeight: 600,
              color: TEXT_SUB,
            }}
          >
            Claude Code 設定取込可
          </div>
        </div>
      )}

      {/* Beat 02: Agents Window 全面刷新・応答性3倍 */}
      {frame >= 118 && frame < 256 && (
        <div
          style={{
            position: 'absolute',
            top: 490,
            left: 72,
            width: 936,
            opacity: b2O,
            transform: `translateY(${b2Y}px)`,
          }}
        >
          <div style={{fontSize: 48, fontWeight: 800, color: CYAN}}>全面刷新</div>
          <div
            style={{
              marginTop: 28,
              fontSize: 88,
              fontWeight: 900,
              color: TEXT_MAIN,
              letterSpacing: '-0.02em',
            }}
          >
            Agents Window
          </div>

          {/* 応答性3倍のSVG半円ゲージ図解 */}
          <div
            style={{
              position: 'relative',
              marginTop: 70,
              width: 936,
              height: 310,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <svg width={380} height={210} style={{overflow: 'visible'}}>
              {/* トラック弧 */}
              <path
                d="M 40 190 A 150 150 0 0 1 340 190"
                fill="none"
                stroke="rgba(148,163,184,0.2)"
                strokeWidth={14}
                strokeLinecap="round"
              />
              {/* 伸びるシアン弧 */}
              <path
                d="M 40 190 A 150 150 0 0 1 340 190"
                fill="none"
                stroke={CYAN}
                strokeWidth={14}
                strokeLinecap="round"
                strokeDasharray={gaugeArcLen}
                strokeDashoffset={gaugeArcLen * (1 - gaugeProg)}
              />
            </svg>
            <div
              style={{
                position: 'absolute',
                top: 96,
                textAlign: 'center',
                transform: `scale(${multScale})`,
              }}
            >
              <div style={{fontSize: 44, fontWeight: 700, color: TEXT_SUB}}>
                応答性
              </div>
              <div
                style={{
                  fontSize: 108,
                  fontWeight: 900,
                  color: CYAN,
                  lineHeight: 1.05,
                  textShadow: '0 0 42px rgba(56,189,248,0.45)',
                }}
              >
                3倍
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 90,
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                borderLeft: `6px solid ${CYAN}`,
                paddingLeft: 24,
                fontSize: 38,
                fontWeight: 600,
                color: TEXT_SUB,
              }}
            >
              高速化・省メモリ
            </span>
            <span
              style={{
                border: `3px solid ${CYAN}`,
                borderRadius: 999,
                padding: '6px 24px',
                fontSize: 38,
                fontWeight: 700,
                color: CYAN,
              }}
            >
              オープンベータ
            </span>
          </div>
        </div>
      )}

      {/* Beat 03: 外部メンション @Cursor → @Build */}
      {frame >= 238 && (
        <div
          style={{
            position: 'absolute',
            top: 490,
            left: 72,
            width: 936,
            opacity: b3O,
            transform: `translateY(${b3Y}px)`,
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 28}}>
            <span style={{fontSize: 48, fontWeight: 800, color: CYAN}}>
              外部メンション
            </span>
            <span
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: AMBER,
                border: `3px solid ${AMBER}`,
                borderRadius: 999,
                padding: '4px 22px',
              }}
            >
              12/7〜
            </span>
          </div>

          <div style={{marginTop: 56, textAlign: 'center'}}>
            <span
              style={{
                display: 'inline-block',
                position: 'relative',
                fontSize: 72,
                fontWeight: 800,
                color: TEXT_MUTED,
              }}
            >
              @Cursor
              <svg
                width={310}
                height={14}
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '55%',
                  transform: 'translate(-50%, -50%)',
                  overflow: 'visible',
                }}
              >
                <line
                  x1={0}
                  y1={7}
                  x2={310 * mStrikeProg}
                  y2={7}
                  stroke="#64748B"
                  strokeWidth={6}
                  strokeLinecap="round"
                />
              </svg>
            </span>

            {/* 縦矢印 */}
            <svg
              width={100}
              height={120}
              style={{display: 'block', margin: '18px auto', overflow: 'visible'}}
            >
              <line
                x1={50}
                y1={0}
                x2={50}
                y2={96 * mArrowProg}
                stroke={CYAN}
                strokeWidth={6}
                strokeLinecap="round"
              />
              {mArrowProg > 0.7 && (
                <polyline
                  points="28,76 50,102 72,76"
                  fill="none"
                  stroke={CYAN}
                  strokeWidth={6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>

            <div
              style={{
                fontSize: 104,
                fontWeight: 900,
                color: CYAN,
                transform: `scale(${buildScale})`,
                textShadow: '0 0 44px rgba(56,189,248,0.45)',
              }}
            >
              @Build
            </div>
          </div>

          <div style={{marginTop: 76}}>
            <div style={{fontSize: 38, fontWeight: 600, color: TEXT_SUB}}>
              Slack / GitHub / Linear / Jira
            </div>
            <div
              style={{
                marginTop: 22,
                fontSize: 38,
                fontWeight: 700,
                color: EMERALD,
              }}
            >
              agent・APIは従来どおり
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------------- Ch.4: 変わらないこと (f698-897, 実質 23.5..29.5s) ---------------- */

const UNCHANGED_ITEMS: Array<{title: string; sub?: string; delay: number}> = [
  {title: 'IDE本体', delay: 14},
  {title: '会話履歴', sub: 'エージェントセッション', delay: 50},
  {title: '他社モデル', sub: 'Anthropic / Google / オープン', delay: 86},
];

const Chapter4Unchanged: React.FC = () => {
  const frame = useCurrentFrame();

  const enterO = fadeIn(frame, 0, 14);
  const exitO = fadeOut(frame, 182, 199);
  const exitY = interpolate(frame, [182, 199], [0, -32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  // カメラ：落ち着いた緩やかなズームアウト
  const camScale = interpolate(frame, [0, 190], [1.05, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(frame, [0, 190], [-10, 12], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const lineProg = drawProgress(frame, 4, 28);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: enterO * exitO,
        transform: `translateY(${camY + exitY}px) scale(${camScale})`,
      }}
    >
      {/* 見出し＋エメラルド下線 */}
      <div style={{position: 'absolute', top: 240, left: 72, width: 936}}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: TEXT_MAIN,
            letterSpacing: '-0.02em',
          }}
        >
          変わらないこと
        </div>
        <svg width={936} height={18} style={{marginTop: 20}}>
          <line
            x1={0}
            y1={9}
            x2={560 * lineProg}
            y2={9}
            stroke={EMERALD}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 3つの大きいチェック項目 */}
      {UNCHANGED_ITEMS.map((item, idx) => {
        const y = 510 + idx * 320;
        const circleProg = drawProgress(frame, item.delay, item.delay + 18);
        const checkProg = drawProgress(frame, item.delay + 10, item.delay + 24);
        const textO = fadeIn(frame, item.delay + 4, item.delay + 18);
        const textX = interpolate(
          frame,
          [item.delay + 4, item.delay + 20],
          [32, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        );
        const circleCircum = 2 * Math.PI * 46;

        return (
          <div
            key={item.title}
            style={{
              position: 'absolute',
              top: y,
              left: 72,
              width: 936,
              paddingBottom: 56,
              borderBottom:
                idx < 2 ? '3px solid rgba(52,211,153,0.22)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 44,
            }}
          >
            {/* 描かれる円＋チェックマーク */}
            <svg width={110} height={110} style={{flexShrink: 0}}>
              <circle
                cx={55}
                cy={55}
                r={46}
                fill="rgba(52,211,153,0.1)"
                stroke={EMERALD}
                strokeWidth={5}
                strokeDasharray={circleCircum}
                strokeDashoffset={circleCircum * (1 - circleProg)}
              />
              <polyline
                points="32,57 49,73 80,39"
                fill="none"
                stroke={EMERALD}
                strokeWidth={7}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={80}
                strokeDashoffset={80 * (1 - checkProg)}
              />
            </svg>

            <div
              style={{
                opacity: textO,
                transform: `translateX(${textX}px)`,
              }}
            >
              <div
                style={{
                  fontSize: 76,
                  fontWeight: 900,
                  color: TEXT_MAIN,
                  lineHeight: 1.15,
                }}
              >
                {item.title}
              </div>
              {item.sub && (
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 36,
                    fontWeight: 600,
                    color: TEXT_SUB,
                  }}
                >
                  {item.sub}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- Ch.5: 確認 (f878-1151, 実質 29.5..38.0s) ---------------- */

const CHECK_ITEMS: Array<{
  num: string;
  main: string;
  mainSize: number;
  sub: string;
  subColor?: string;
  delay: number;
}> = [
  {
    num: '1',
    main: '@Build へ変更',
    mainSize: 68,
    sub: 'メンション設定',
    delay: 16,
  },
  {
    num: '2',
    main: '新画面は不具合ではない',
    mainSize: 60,
    sub: 'Agents Window 刷新',
    delay: 74,
  },
  {
    num: '3',
    main: '判断を急がない',
    mainSize: 68,
    sub: '料金変更の発表なし',
    subColor: EMERALD,
    delay: 132,
  },
];

const Chapter5Checklist: React.FC = () => {
  const frame = useCurrentFrame();

  const enterO = fadeIn(frame, 0, 14);
  const exitO = fadeOut(frame, 256, 273);
  const exitY = interpolate(frame, [256, 273], [0, -32], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.in(Easing.cubic),
  });

  // カメラ：1→2→3 を追う縦パン＋微ズームイン
  const camScale = interpolate(frame, [0, 260], [0.98, 1.03], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const camY = interpolate(frame, [0, 260], [20, -16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const headLineProg = drawProgress(frame, 4, 26);
  const spineProg = drawProgress(frame, 18, 148);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: enterO * exitO,
        transform: `translateY(${camY + exitY}px) scale(${camScale})`,
      }}
    >
      {/* 見出し */}
      <div style={{position: 'absolute', top: 235, left: 72, width: 936}}>
        <div
          style={{
            fontSize: 84,
            fontWeight: 900,
            color: TEXT_MAIN,
            letterSpacing: '-0.02em',
          }}
        >
          確認 3つ
        </div>
        <svg width={936} height={18} style={{marginTop: 20}}>
          <line
            x1={0}
            y1={9}
            x2={380 * headLineProg}
            y2={9}
            stroke={AMBER}
            strokeWidth={6}
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 縦に伸びるアンバーの軸線 */}
      <svg
        width={1080}
        height={1920}
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        <line
          x1={134}
          y1={530}
          x2={134}
          y2={530 + 690 * spineProg}
          stroke="rgba(251,191,36,0.45)"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>

      {/* 番号 1・2・3 と短いフレーズ */}
      {CHECK_ITEMS.map((item, idx) => {
        const y = 475 + idx * 340;
        const circleProg = drawProgress(frame, item.delay, item.delay + 18);
        const itemO = fadeIn(frame, item.delay + 4, item.delay + 18);
        const itemX = interpolate(
          frame,
          [item.delay + 4, item.delay + 20],
          [32, 0],
          {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          },
        );
        const circum = 2 * Math.PI * 50;

        return (
          <div
            key={item.num}
            style={{
              position: 'absolute',
              top: y,
              left: 72,
              width: 936,
              display: 'flex',
              alignItems: 'center',
              gap: 38,
            }}
          >
            {/* 番号バッジ（円描画） */}
            <div
              style={{
                position: 'relative',
                width: 124,
                height: 124,
                flexShrink: 0,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg
                width={124}
                height={124}
                style={{position: 'absolute', inset: 0}}
              >
                <circle
                  cx={62}
                  cy={62}
                  r={50}
                  fill="#0D152B"
                  stroke={AMBER}
                  strokeWidth={5}
                  strokeDasharray={circum}
                  strokeDashoffset={circum * (1 - circleProg)}
                />
              </svg>
              <span
                style={{
                  position: 'relative',
                  fontSize: 52,
                  fontWeight: 900,
                  color: AMBER,
                  opacity: itemO,
                }}
              >
                {item.num}
              </span>
            </div>

            {/* フレーズ */}
            <div
              style={{
                opacity: itemO,
                transform: `translateX(${itemX}px)`,
              }}
            >
              <div
                style={{
                  fontSize: item.mainSize,
                  fontWeight: 900,
                  color: TEXT_MAIN,
                  lineHeight: 1.2,
                  letterSpacing: '-0.02em',
                }}
              >
                {item.main}
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 38,
                  fontWeight: 700,
                  color: item.subColor ?? TEXT_SUB,
                }}
              >
                {item.sub}
              </div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- Ch.6: まとめ (f1132-1319, 実質 38.0..43.0s + 暗転背面) ---------------- */

const Chapter6Summary: React.FC = () => {
  const frame = useCurrentFrame();

  const enterO = fadeIn(frame, 0, 18);

  // カメラ：画面いっぱいの結論へゆっくり堂々とズームイン
  const camScale = interpolate(frame, [0, 160], [0.96, 1.06], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const frameProg = drawProgress(frame, 8, 42);
  const line1O = fadeIn(frame, 8, 22);
  const line1Y = slideUp(frame, 8, 24, 30);

  const line2O = fadeIn(frame, 18, 34);
  const line2Y = slideUp(frame, 18, 36, 36);
  const underlineProg = drawProgress(frame, 28, 54);

  const line3O = fadeIn(frame, 30, 46);
  const line3Y = slideUp(frame, 30, 48, 32);

  const subO = fadeIn(frame, 52, 70);
  const subY = slideUp(frame, 52, 70, 24);

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT,
        opacity: enterO,
        transform: `scale(${camScale})`,
      }}
    >
      {/* 四隅のミニマルなフレーミングライン（線幅 5px） */}
      <svg
        width={1080}
        height={1920}
        style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}
      >
        {/* 左上 */}
        <polyline
          points="72,420 72,340 160,340"
          fill="none"
          stroke={CYAN}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.55 * frameProg}
        />
        {/* 右下 */}
        <polyline
          points="1008,1420 1008,1500 920,1500"
          fill="none"
          stroke={CYAN}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.55 * frameProg}
        />
      </svg>

      {/* 画面いっぱいの結論メッセージ */}
      <div
        style={{
          position: 'absolute',
          top: 480,
          left: 72,
          width: 936,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            color: TEXT_SUB,
            opacity: line1O,
            transform: `translateY(${line1Y}px)`,
          }}
        >
          名前ではなく、
        </div>

        <div
          style={{
            marginTop: 36,
            fontSize: 104,
            fontWeight: 900,
            color: TEXT_MAIN,
            lineHeight: 1.15,
            letterSpacing: '-0.02em',
            opacity: line2O,
            transform: `translateY(${line2Y}px)`,
          }}
        >
          使えるかどうか
        </div>

        {/* シアンの強調アンダーライン（8px） */}
        <svg width={760} height={20} style={{marginTop: 14}}>
          <line
            x1={380 - 380 * underlineProg}
            y1={10}
            x2={380 + 380 * underlineProg}
            y2={10}
            stroke={CYAN}
            strokeWidth={8}
            strokeLinecap="round"
          />
        </svg>

        <div
          style={{
            marginTop: 22,
            fontSize: 96,
            fontWeight: 900,
            color: CYAN,
            textShadow: '0 0 44px rgba(56,189,248,0.4)',
            opacity: line3O,
            transform: `translateY(${line3Y}px)`,
          }}
        >
          で決める
        </div>

        {/* エメラルド安心メッセージ */}
        <div
          style={{
            marginTop: 110,
            display: 'inline-block',
            borderTop: '4px solid rgba(52,211,153,0.45)',
            paddingTop: 42,
            fontSize: 52,
            fontWeight: 800,
            color: EMERALD,
            opacity: subO,
            transform: `translateY(${subY}px)`,
          }}
        >
          乗り換えを急ぐ理由はない
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Ch.7: アウトロ (f1290-1469, 43.0..49.0s 固定仕様) ---------------- */

const Chapter7Outro: React.FC = () => {
  const frame = useCurrentFrame();

  // lf 0-29 (43.0-44.0s): 1秒 dip to black
  const dipO = interpolate(frame, [0, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // lf 30-89 (44.0-46.0s): ロゴ スライドアップ（2秒）
  const logoY = interpolate(frame, [30, 89], [140, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const logoO = interpolate(frame, [30, 54], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: frame >= 30 ? '#000000' : 'transparent'}}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: '#000000',
          opacity: dipO,
        }}
      />
      {frame >= 30 && (
        <Img
          src={staticFile('logo.png')}
          style={{
            position: 'absolute',
            left: (1080 - 760) / 2,
            top: (1920 - 235) / 2,
            width: 760,
            height: 235,
            objectFit: 'contain',
            opacity: logoO,
            transform: `translateY(${logoY}px)`,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

/* ---------------- BGM 音量オートメーション（前回と同一） ---------------- */
// 0-60f: 0→0.22 / 60-1289f: 0.14 / 1290-1319f: 0.14→0.18
// 1320-1439f: 0.14 / 1440-1469f: 0.14→0
const bgmVolume = (frame: number): number =>
  interpolate(
    frame,
    [0, 60, 61, 1289, 1319, 1320, 1439, 1469],
    [0, 0.22, 0.14, 0.14, 0.18, 0.14, 0.14, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

/* ---------------- コンポジション本体 ---------------- */

export const GrokBuildV2: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BG_TOP}}>
      {/* BGM（f0 から全編） */}
      <Audio src={staticFile('bgm.mp3')} volume={bgmVolume} />

      {/* 持続背景空間 */}
      <PersistentBackdrop />

      {/* 映像チャプター（重なりをもたせて連続遷移） */}
      <Sequence from={0} durationInFrames={102}>
        <Chapter1Hook />
      </Sequence>
      <Sequence from={84} durationInFrames={276}>
        <Chapter2ConclusionTimeline />
      </Sequence>
      <Sequence from={338} durationInFrames={380}>
        <Chapter3Changes />
      </Sequence>
      <Sequence from={698} durationInFrames={200}>
        <Chapter4Unchanged />
      </Sequence>
      <Sequence from={878} durationInFrames={274}>
        <Chapter5Checklist />
      </Sequence>
      <Sequence from={1132} durationInFrames={188}>
        <Chapter6Summary />
      </Sequence>
      <Sequence from={1290} durationInFrames={180}>
        <Chapter7Outro />
      </Sequence>

      {/* ナレーション（固定配置フレーム） */}
      <Sequence from={0} durationInFrames={90}>
        <Audio src={staticFile('narration/scene1.mp3')} />
      </Sequence>
      <Sequence from={90} durationInFrames={255}>
        <Audio src={staticFile('narration/scene2.mp3')} />
      </Sequence>
      <Sequence from={345} durationInFrames={360}>
        <Audio src={staticFile('narration/scene3.mp3')} />
      </Sequence>
      <Sequence from={705} durationInFrames={180}>
        <Audio src={staticFile('narration/scene4.mp3')} />
      </Sequence>
      <Sequence from={885} durationInFrames={255}>
        <Audio src={staticFile('narration/scene5.mp3')} />
      </Sequence>
      <Sequence from={1140} durationInFrames={150}>
        <Audio src={staticFile('narration/scene6.mp3')} />
      </Sequence>
      <Sequence from={1320} durationInFrames={150}>
        <Audio src={staticFile('narration/scene7.mp3')} />
      </Sequence>
    </AbsoluteFill>
  );
};
