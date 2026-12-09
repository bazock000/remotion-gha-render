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
 * Grok Build 紹介動画（縦型 1080x1920 / 30fps / 1470フレーム）
 * 仕様: ~/workspace/grok-build-video/PLAN.md
 * - 効果音なし。音は BGM とナレーションのみ。
 * - ナレーションは public/narration/sceneN.mp3 を各シーン開始フレームに配置。
 * - BGM は public/bgm.mp3 を f0 から配置し volume コールバックで自動化。
 */

const BG = '#0B1020';
const BG_END = '#111A33';
const CARD = '#162038';
const CARD_BORDER = '#2A395E';
const TEXT = '#F8FAFC';
const SUB = '#CBD5E1';
const MUTED = '#94A3B8';
const ACCENT = '#38BDF8';
const EMERALD = '#34D399';
const AMBER = '#FBBF24';
const FONT = "'Noto Sans JP', sans-serif";
const MONO = 'monospace';

const SPRING = {damping: 16, stiffness: 140, mass: 0.9};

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

const bgStyle: React.CSSProperties = {
  fontFamily: FONT,
  background: `linear-gradient(180deg, ${BG} 0%, ${BG_END} 100%)`,
};

const pillStyle = (bg: string, color: string, border: string): React.CSSProperties => ({
  display: 'inline-block',
  padding: '10px 28px',
  borderRadius: 999,
  backgroundColor: bg,
  border: `1.5px solid ${border}`,
  color,
  fontSize: 34,
  fontWeight: 700,
});

/* ---------------- Scene 1: フック (f0-89) ---------------- */

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const labelO = fadeIn(frame, 0, 12);
  const labelY = interpolate(frame, [0, 12], [24, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const strikeW = interpolate(frame, [15, 30], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const newS = spring({frame: frame - 15, fps, config: SPRING});
  const line1O = fadeIn(frame, 32, 44);
  const line1Y = interpolate(frame, [32, 44], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2O = fadeIn(frame, 38, 50);
  const line2Y = interpolate(frame, [38, 50], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outO = fadeOut(frame, 82, 89);

  return (
    <AbsoluteFill style={{...bgStyle, opacity: outO}}>
      {/* 中央ラジアルグロー */}
      <div
        style={{
          position: 'absolute',
          left: 540 - 420,
          top: 810 - 420,
          width: 840,
          height: 840,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(56,189,248,0.12) 0%, rgba(56,189,248,0) 70%)`,
        }}
      />
      {/* 上部ラベル */}
      <div style={{position: 'absolute', top: 520, left: 0, width: 1080, textAlign: 'center', opacity: labelO, transform: `translateY(${labelY}px)`}}>
        <span style={pillStyle('#1E293B', ACCENT, ACCENT)}>AIコーディングエディタ速報</span>
      </div>
      {/* 旧名カード */}
      <div
        style={{
          position: 'absolute',
          top: 660,
          left: (1080 - 680) / 2,
          width: 680,
          height: 150,
          backgroundColor: CARD,
          borderRadius: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: labelO,
          transform: `translateY(${labelY}px)`,
        }}
      >
        <span style={{color: MUTED, fontSize: 84, fontWeight: 800}}>Cursor</span>
        {/* 取り消し線（左→右） */}
        <div
          style={{
            position: 'absolute',
            left: 60,
            top: 73,
            width: `${(strikeW / 100) * 560}px`,
            height: 4,
            backgroundColor: '#64748B',
          }}
        />
      </div>
      {/* 矢印 */}
      <div
        style={{
          position: 'absolute',
          top: 830,
          left: 0,
          width: 1080,
          textAlign: 'center',
          color: ACCENT,
          fontSize: 56,
          opacity: newS,
        }}
      >
        ↓
      </div>
      {/* 新名カード */}
      <div
        style={{
          position: 'absolute',
          top: 900,
          left: (1080 - 760) / 2,
          width: 760,
          height: 170,
          backgroundColor: '#0F2942',
          border: `2px solid ${ACCENT}`,
          borderRadius: 28,
          boxShadow: '0 0 40px rgba(56,189,248,0.28)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: newS,
          transform: `scale(${interpolate(newS, [0, 1], [0.88, 1])})`,
        }}
      >
        <span style={{color: TEXT, fontSize: 88, fontWeight: 800}}>Grok Build</span>
      </div>
      {/* 下部フックテロップ */}
      <div style={{position: 'absolute', top: 1120, left: 0, width: 1080, textAlign: 'center'}}>
        <div style={{color: TEXT, fontSize: 58, fontWeight: 800, opacity: line1O, transform: `translateY(${line1Y}px)`}}>
          突然使えなくなる？
        </div>
        <div style={{color: ACCENT, fontSize: 48, fontWeight: 700, marginTop: 20, opacity: line2O, transform: `translateY(${line2Y}px)`}}>
          何が変わるのか 40秒で整理
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene 2: 結論と経緯 (f90-344) ---------------- */

const PRODUCTS = [
  {label: '汎用チャット', name: 'Grok', highlight: false},
  {label: 'コーディング', name: 'Grok Build', highlight: true},
  {label: '知識労働向け', name: 'Grok Bot', highlight: false},
  {label: 'API', name: 'Grok API', highlight: false},
  {label: 'リポジトリ', name: 'Grok Origin', highlight: false},
];

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const bannerS = spring({frame, fps, config: SPRING});
  const timelineO = fadeIn(frame, 24, 40);
  const timelineY = interpolate(frame, [24, 40], [20, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outO = fadeOut(frame, 245, 254);
  const outY = interpolate(frame, [245, 254], [0, -20], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{...bgStyle, opacity: outO, transform: `translateY(${outY}px)`}}>
      {/* 結論バナー */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 72,
          width: 936,
          height: 180,
          borderRadius: 24,
          backgroundColor: 'rgba(52, 211, 153, 0.14)',
          border: `2px solid ${EMERALD}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: bannerS,
          transform: `scale(${interpolate(bannerS, [0, 1], [0.94, 1])})`,
        }}
      >
        <div style={{color: EMERALD, fontSize: 32, fontWeight: 700}}>結論</div>
        <div style={{color: TEXT, fontSize: 56, fontWeight: 800, marginTop: 6}}>使えなくなる話ではない</div>
        <div style={{color: SUB, fontSize: 34, fontWeight: 600, marginTop: 8}}>中核となる体験は従来どおり（公式明記）</div>
      </div>
      {/* 経緯タイムライン */}
      <div
        style={{
          position: 'absolute',
          top: 440,
          left: 72,
          width: 936,
          height: 130,
          borderRadius: 20,
          backgroundColor: CARD,
          border: `1.5px solid ${CARD_BORDER}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 36px',
          opacity: timelineO,
          transform: `translateY(${timelineY}px)`,
        }}
      >
        <div>
          <div style={{color: ACCENT, fontSize: 34, fontWeight: 800}}>2026.8</div>
          <div style={{color: SUB, fontSize: 30, marginTop: 4}}>SpaceXがCursor買収完了</div>
        </div>
        <div style={{color: ACCENT, fontSize: 40}}>→</div>
        <div style={{textAlign: 'right'}}>
          <div style={{color: ACCENT, fontSize: 34, fontWeight: 800}}>2026.11.30</div>
          <div style={{color: TEXT, fontSize: 30, fontWeight: 700, marginTop: 4}}>ブランド統合を公式発表</div>
        </div>
      </div>
      {/* 製品群ラベル */}
      <div style={{position: 'absolute', top: 600, left: 72, color: MUTED, fontSize: 34, fontWeight: 700, opacity: fadeIn(frame, 45, 60)}}>
        SpaceX AI部門 製品ラインナップ整理
      </div>
      {/* 製品群カード */}
      {PRODUCTS.map((p, i) => {
        const start = 55 + i * 12;
        const s = spring({frame: frame - start, fps, config: SPRING});
        const isPulse = p.highlight;
        const pulse = isPulse
          ? interpolate(frame, [140, 152, 165], [1, 1.03, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 1;
        const glow = isPulse
          ? interpolate(frame, [140, 152], [0, 0.35], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          : 0;
        return (
          <div
            key={p.name}
            style={{
              position: 'absolute',
              top: 660 + i * 180,
              left: 72,
              width: 936,
              height: 156,
              borderRadius: 20,
              backgroundColor: p.highlight ? '#0F2942' : CARD,
              border: p.highlight ? `2.5px solid ${ACCENT}` : `1.5px solid ${CARD_BORDER}`,
              boxShadow: `0 0 40px rgba(56,189,248,${glow})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 36px',
              opacity: s,
              transform: `translateX(${interpolate(s, [0, 1], [-32, 0])}px) scale(${pulse})`,
            }}
          >
            <div style={{color: SUB, fontSize: 36, fontWeight: 600}}>{p.label}</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
              <span style={{color: p.highlight ? ACCENT : TEXT, fontSize: 46, fontWeight: 800}}>{p.name}</span>
              {p.highlight && (
                <span
                  style={{
                    backgroundColor: ACCENT,
                    color: BG,
                    fontSize: 28,
                    fontWeight: 800,
                    padding: '8px 20px',
                    borderRadius: 999,
                  }}
                >
                  ★旧Cursor
                </span>
              )}
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- Scene 3: 変わること 3点 (f345-704) ---------------- */

const stepCardBase: React.CSSProperties = {
  position: 'absolute',
  left: 72,
  width: 936,
  height: 350,
  borderRadius: 28,
  backgroundColor: CARD,
  display: 'flex',
  padding: '32px 36px',
  gap: 28,
};

const numberBadge = (bg: string, color: string): React.CSSProperties => ({
  flexShrink: 0,
  width: 68,
  height: 68,
  borderRadius: '50%',
  backgroundColor: bg,
  color,
  fontSize: 38,
  fontWeight: 800,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

const subPill = (bg: string, color: string, border?: string): React.CSSProperties => ({
  display: 'inline-block',
  backgroundColor: bg,
  color,
  border: border ?? 'none',
  fontSize: 30,
  fontWeight: 600,
  padding: '8px 20px',
  borderRadius: 12,
  marginTop: 18,
});

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const headO = fadeIn(frame, 0, 14);
  const headY = interpolate(frame, [0, 14], [-16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outO = fadeOut(frame, 350, 359);

  // 各カードの登場・ハイライト状態
  const cardState = (enterStart: number, activeUntil: number) => {
    const s = spring({frame: frame - enterStart, fps, config: SPRING});
    const active = frame < activeUntil;
    return {
      opacity: s * (active ? 1 : 0.68),
      y: interpolate(s, [0, 1], [40, 0]),
      border: active ? `2.5px solid ${ACCENT}` : `1.5px solid ${CARD_BORDER}`,
    };
  };
  const c1 = cardState(18, 120);
  const c2 = cardState(120, 240);
  const c3 = cardState(240, 350);

  return (
    <AbsoluteFill style={{...bgStyle, opacity: outO}}>
      {/* ヘッダー */}
      <div style={{position: 'absolute', top: 200, left: 0, width: 1080, textAlign: 'center', opacity: headO, transform: `translateY(${headY}px)`}}>
        <span style={pillStyle('rgba(56,189,248,0.16)', ACCENT, ACCENT)}>CHANGE</span>
        <div style={{color: TEXT, fontSize: 64, fontWeight: 800, marginTop: 18}}>変わること 3つ</div>
      </div>
      {/* Card 1 */}
      <div style={{...stepCardBase, top: 400, opacity: c1.opacity, transform: `translateY(${c1.y}px)`, border: c1.border}}>
        <div style={numberBadge(ACCENT, BG)}>1</div>
        <div>
          <div style={{color: TEXT, fontSize: 42, fontWeight: 800}}>製品名とターミナル版の登場</div>
          <div style={{color: '#E2E8F0', fontSize: 36, fontWeight: 600, marginTop: 14}}>デスクトップ版：Grok Build</div>
          <div style={{color: ACCENT, fontSize: 36, fontWeight: 700, marginTop: 8}}>ターミナル版：Grok Build TUI</div>
          <span style={subPill('#1E293B', SUB)}>Claude Code の設定を取り込み可能</span>
        </div>
      </div>
      {/* Card 2 */}
      <div style={{...stepCardBase, top: 786, opacity: c2.opacity, transform: `translateY(${c2.y}px)`, border: c2.border}}>
        <div style={numberBadge(ACCENT, BG)}>2</div>
        <div>
          <div style={{color: TEXT, fontSize: 42, fontWeight: 800}}>Agents Window が全面刷新</div>
          <div style={{display: 'flex', gap: 16, marginTop: 18}}>
            {['読み込み高速化', 'メモリ削減', '応答性 3倍'].map((t) => (
              <span
                key={t}
                style={{
                  backgroundColor: '#0F2942',
                  border: `1.5px solid ${ACCENT}`,
                  color: ACCENT,
                  fontSize: 32,
                  fontWeight: 700,
                  padding: '12px 18px',
                  borderRadius: 14,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <span style={subPill('#1E293B', SUB)}>オープンベータとして先行提供</span>
        </div>
      </div>
      {/* Card 3 */}
      <div style={{...stepCardBase, top: 1172, opacity: c3.opacity, transform: `translateY(${c3.y}px)`, border: c3.border}}>
        <div style={numberBadge(ACCENT, BG)}>3</div>
        <div>
          <div style={{color: TEXT, fontSize: 42, fontWeight: 800}}>外部メンションの切り替え</div>
          <div style={{color: ACCENT, fontSize: 46, fontWeight: 800, fontFamily: MONO, marginTop: 14}}>@Cursor → @Build</div>
          <div style={{color: '#E2E8F0', fontSize: 30, marginTop: 10}}>12月7日から（Slack・GitHub・Linear・Jira）</div>
          <span style={{...subPill('rgba(52,211,153,0.14)', EMERALD, `1px solid ${EMERALD}`), fontSize: 28}}>
            agent コマンド・API連携は従来どおり動作
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene 4: 変わらないこと (f705-884) ---------------- */

const STAY_ITEMS = [
  {title: 'IDE本体', sub: 'エディタの中核操作は従来どおり'},
  {title: 'エージェントセッション', sub: 'これまでの作業・会話の履歴は保持'},
  {title: '他社モデルの利用', sub: 'Anthropic・Google・オープンモデルも利用可能'},
];

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const headO = fadeIn(frame, 0, 14);
  const headY = interpolate(frame, [0, 14], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outO = fadeOut(frame, 170, 179);

  return (
    <AbsoluteFill style={{...bgStyle, opacity: outO}}>
      {/* 上部エメラルドグロー */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1080,
          height: 700,
          background: 'linear-gradient(180deg, rgba(52, 211, 153, 0.10) 0%, rgba(52, 211, 153, 0) 100%)',
        }}
      />
      {/* ヘッダー */}
      <div style={{position: 'absolute', top: 230, left: 0, width: 1080, textAlign: 'center', opacity: headO, transform: `translateY(${headY}px)`}}>
        <span style={pillStyle('rgba(52,211,153,0.16)', EMERALD, EMERALD)}>STAY THE SAME</span>
        <div style={{color: TEXT, fontSize: 64, fontWeight: 800, marginTop: 18}}>変わらないこと</div>
        <div style={{color: SUB, fontSize: 36, fontWeight: 600, marginTop: 14}}>普段の開発環境はそのまま維持</div>
      </div>
      {/* 安心カード */}
      {STAY_ITEMS.map((item, i) => {
        const start = 18 + i * 32;
        const s = spring({frame: frame - start, fps, config: SPRING});
        const checkS = spring({frame: frame - start, fps, config: {damping: 12, stiffness: 160, mass: 0.9}});
        return (
          <div
            key={item.title}
            style={{
              position: 'absolute',
              top: 500 + i * 300,
              left: 72,
              width: 936,
              height: 260,
              borderRadius: 28,
              backgroundColor: '#14222E',
              border: `2px solid ${EMERALD}`,
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              padding: '0 40px',
              opacity: s,
              transform: `translateX(${interpolate(s, [0, 1], [-30, 0])}px)`,
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 80,
                height: 80,
                borderRadius: '50%',
                backgroundColor: EMERALD,
                color: BG,
                fontSize: 48,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${interpolate(checkS, [0, 1], [0.6, 1])})`,
              }}
            >
              ✓
            </div>
            <div>
              <div style={{color: TEXT, fontSize: i === 0 ? 48 : 46, fontWeight: 800}}>{item.title}</div>
              <div style={{color: SUB, fontSize: 32, marginTop: 10}}>{item.sub}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- Scene 5: 確認すべき 3つのポイント (f885-1139) ---------------- */

const CHECK_ITEMS = [
  {title: 'メンションを書き換える', desc: '連携運用がある場合は @Cursor → @Build へ', descColor: AMBER},
  {title: '新画面を不具合と誤判断しない', desc: 'Agents Window の表示変化は刷新による仕様', descColor: SUB},
  {title: '料金・契約の判断を急がない', desc: '今回の公式発表に料金変更の話はない', descColor: SUB},
];

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const headO = fadeIn(frame, 0, 14);
  const headY = interpolate(frame, [0, 14], [16, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const outO = fadeOut(frame, 245, 254);

  return (
    <AbsoluteFill style={{...bgStyle, opacity: outO}}>
      {/* ヘッダー */}
      <div style={{position: 'absolute', top: 220, left: 0, width: 1080, textAlign: 'center', opacity: headO, transform: `translateY(${headY}px)`}}>
        <span style={pillStyle('rgba(251,191,36,0.16)', AMBER, AMBER)}>ACTION CHECK</span>
        <div style={{color: TEXT, fontSize: 60, fontWeight: 800, marginTop: 18}}>確認すべき 3つのポイント</div>
      </div>
      {/* 確認リストカード */}
      {CHECK_ITEMS.map((item, i) => {
        const start = [18, 68, 130][i];
        const s = spring({frame: frame - start, fps, config: SPRING});
        // 出現直後15fだけ枠線をアンバーに光らせる
        const lit = frame >= start && frame < start + 15;
        return (
          <div
            key={item.title}
            style={{
              position: 'absolute',
              top: 440 + i * 340,
              left: 72,
              width: 936,
              height: 300,
              borderRadius: 28,
              backgroundColor: CARD,
              border: `2px solid ${lit ? AMBER : '#334155'}`,
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              padding: '0 40px',
              opacity: s,
              transform: `translateY(${interpolate(s, [0, 1], [30, 0])}px)`,
            }}
          >
            <div
              style={{
                flexShrink: 0,
                width: 76,
                height: 76,
                borderRadius: 20,
                backgroundColor: AMBER,
                color: BG,
                fontSize: 44,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {i + 1}
            </div>
            <div>
              <div style={{color: TEXT, fontSize: 44, fontWeight: 800}}>{item.title}</div>
              <div style={{color: item.descColor, fontSize: 34, fontWeight: 600, marginTop: 12}}>{item.desc}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ---------------- Scene 6: 締めの判断 (f1140-1289) ---------------- */

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const cardS = spring({frame, fps, config: SPRING});
  const mainO = fadeIn(frame, 22, 40);
  const mainY = interpolate(frame, [22, 40], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineScale = interpolate(frame, [55, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const subO = fadeIn(frame, 60, 75);

  return (
    <AbsoluteFill style={bgStyle}>
      <div
        style={{
          position: 'absolute',
          top: 620,
          left: 72,
          width: 936,
          height: 560,
          borderRadius: 36,
          backgroundColor: '#121B33',
          border: `2px solid ${ACCENT}`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          opacity: cardS,
          transform: `scale(${interpolate(cardS, [0, 1], [0.94, 1])})`,
        }}
      >
        <div style={{color: ACCENT, fontSize: 32, fontWeight: 700}}>まとめ</div>
        <div style={{marginTop: 48, opacity: mainO, transform: `translateY(${mainY}px)`}}>
          <div style={{color: SUB, fontSize: 60, fontWeight: 800}}>名前ではなく</div>
          <div style={{color: TEXT, fontSize: 64, fontWeight: 800, marginTop: 12}}>「使えるかどうか」で決める</div>
        </div>
        <div
          style={{
            width: 180,
            height: 3,
            backgroundColor: ACCENT,
            margin: '36px auto 0',
            transform: `scaleX(${lineScale})`,
          }}
        />
        <div style={{color: EMERALD, fontSize: 44, fontWeight: 700, marginTop: 36, opacity: subO}}>
          乗り換えを急ぐ理由はない
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------------- Scene 7: アウトロ (f1290-1469) ---------------- */

const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  // lf 0-29: 暗転（下の Scene 6 最終フレームの上に黒を重ねる）
  const dipO = interpolate(frame, [0, 29], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // lf 30-89: ロゴ スライドアップ（2秒）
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
    <AbsoluteFill style={{backgroundColor: frame >= 30 ? '#000000' : 'transparent'}}>
      {/* 暗転レイヤー */}
      <div style={{position: 'absolute', inset: 0, backgroundColor: '#000000', opacity: dipO}} />
      {/* ロゴ（幅760px / 高さ約235px、画面中央） */}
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

/* ---------------- BGM 音量オートメーション ---------------- */
// f0-60: 0→0.22 フェードイン / f60-1289: 0.14 / f1290-1319: 0.14→0.18
// f1320-1439: 0.14 / f1440-1469: 0.14→0 フェードアウト
const bgmVolume = (frame: number): number =>
  interpolate(
    frame,
    [0, 60, 61, 1289, 1319, 1320, 1439, 1469],
    [0, 0.22, 0.14, 0.14, 0.18, 0.14, 0.14, 0],
    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'},
  );

/* ---------------- コンポジション ---------------- */

export const GrokBuildVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      {/* BGM（f0 から全編） */}
      <Audio src={staticFile('bgm.mp3')} volume={bgmVolume} />
      {/* 映像シーン */}
      <Sequence from={0} durationInFrames={90}>
        <Scene1 />
      </Sequence>
      <Sequence from={90} durationInFrames={255}>
        <Scene2 />
      </Sequence>
      <Sequence from={345} durationInFrames={360}>
        <Scene3 />
      </Sequence>
      <Sequence from={705} durationInFrames={180}>
        <Scene4 />
      </Sequence>
      <Sequence from={885} durationInFrames={255}>
        <Scene5 />
      </Sequence>
      {/* Scene 6 は Scene 7 の暗転（f1290-1319）の下で最終フレームを保持するため 30f 延長 */}
      <Sequence from={1140} durationInFrames={180}>
        <Scene6 />
      </Sequence>
      <Sequence from={1290} durationInFrames={180}>
        <Scene7 />
      </Sequence>
      {/* ナレーション（各シーン開始フレームに配置） */}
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
      {/* Scene 7 のセリフは f1320（44.0秒）から */}
      <Sequence from={1320} durationInFrames={150}>
        <Audio src={staticFile('narration/scene7.mp3')} />
      </Sequence>
    </AbsoluteFill>
  );
};
