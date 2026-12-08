import * as React from 'react';
import { THEME } from '../theme/tokens';
import { gaussianPath } from './Motifs';

/*
 * Original line illustrations for page headers (dark) and industry sections (light).
 * Brand rules: no text inside images, no people, robots, brains or circuit boards; indigo line work,
 * amber for the one thing that matters in each scene. All decorative: aria-hidden, meaning lives in nearby text.
 *
 * Motion (same language as the Home chart, global.css "Illustration motion"): each scene builds once, in story order,
 * then holds still. Classes: ha-in (rise and fade), ha-pop (the amber focal point), ha-draw (a line drawing itself,
 * needs pathLength 1 and no dash), ha-fade, ha-grow (bars from their base); d1 to d9 set the order.
 * Header art plays on load; industry art plays when scrolled into view (useReveal). Reduced motion: no animation.
 */

type Palette = {
  line: string;
  card: string;
  cardStroke: string;
  skel: string;
  amber: string;
  amberSoft: string;
  ground: string;
  dot: string;
};

const DARK: Palette = {
  line: THEME.indigoOnDark,
  card: THEME.navyRaised,
  cardStroke: 'rgba(168, 181, 240, 0.35)',
  skel: 'rgba(168, 181, 240, 0.3)',
  amber: THEME.amber,
  amberSoft: THEME.amberOnDark,
  ground: THEME.navy,
  dot: THEME.white,
};

const LIGHT: Palette = {
  line: THEME.indigo,
  card: THEME.white,
  cardStroke: THEME.border,
  skel: THEME.indigoTint,
  amber: THEME.amber,
  amberSoft: THEME.amber,
  ground: THEME.cloud,
  dot: THEME.indigo,
};

/** Animation classes: kind plus order, e.g. a('in', 2) -> "ha-in d2". */
const a = (kind: 'in' | 'pop' | 'draw' | 'fade' | 'grow' | 'grow-x', step: number) => `ha-${kind} d${step}`;

/**
 * Plays an element's animations when it scrolls into view. Server HTML and no-JS visitors see the finished
 * picture; JS hides it only if it starts below the fold, then reveals it on arrival. Off under reduced motion.
 */
export function useReveal<T extends Element>(): [React.RefObject<T>, string] {
  const ref = React.useRef<T>(null);
  const [state, setState] = React.useState<'idle' | 'armed' | 'revealed'>('idle');
  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return undefined;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    setState('armed');
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState('revealed');
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, state === 'armed' ? ' is-armed' : state === 'revealed' ? ' is-armed is-revealed' : ''];
}

function Svg({ viewBox, className, children }: { viewBox: string; className?: string; children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function Card({ x, y, w, h, p, accent = false, r = 8 }: { x: number; y: number; w: number; h: number; p: Palette; accent?: boolean; r?: number }) {
  return <rect x={x} y={y} width={w} height={h} rx={r} fill={p.card} stroke={accent ? p.amber : p.cardStroke} strokeWidth={accent ? 2 : 1.5} />;
}

/** A line of "text" in a card, drawn as a rounded bar. */
function Skel({ x, y, w, p, amber = false }: { x: number; y: number; w: number; p: Palette; amber?: boolean }) {
  return <rect x={x} y={y} width={w} height={6} rx={3} fill={amber ? p.amber : p.skel} opacity={amber ? 0.9 : 1} />;
}

function Check({ x, y, s = 1, color }: { x: number; y: number; s?: number; color: string }) {
  return <path d={`M${x - 5 * s} ${y} l${3.5 * s} ${3.5 * s} l${7 * s} -${7.5 * s}`} stroke={color} strokeWidth={2.2} />;
}

/** A connector with an arrowhead. Solid lines draw themselves; dashed ones fade in. The head arrives last. */
function Arrow({ d, color, head, width = 2, dash, step }: { d: string; color: string; head: string; width?: number; dash?: string; step: number }) {
  return (
    <g stroke={color} strokeWidth={width}>
      {dash ? <path d={d} strokeDasharray={dash} className={a('fade', step)} /> : <path d={d} pathLength={1} className={a('draw', step)} />}
      <path d={head} className={a('fade', step + 1)} />
    </g>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Page header illustrations (dark, 480 x 340)
 * -------------------------------------------------------------------------------------------- */

/** Services: four service lines around one hub, each with its own glyph. */
function ServicesScene() {
  const p = DARK;
  const hub = { x: 240, y: 170 };
  return (
    <>
      <circle cx={hub.x} cy={hub.y} r={64} stroke={p.line} strokeWidth={1.5} strokeDasharray="4 7" opacity={0.6} className={a('fade', 1)} />
      {/* Leadership: compass */}
      <g className={a('in', 1)}>
        <Card x={20} y={26} w={160} h={104} p={p} />
        <circle cx={64} cy={78} r={24} stroke={p.line} strokeWidth={2} />
        <path d="M64 58 L71 78 L64 78 Z" fill={p.amber} />
        <path d="M64 58 L57 78 L64 78 Z" fill={p.amberSoft} opacity={0.7} />
        <path d="M64 98 L71 78 L57 78 Z" fill={p.line} opacity={0.5} />
        <Skel x={102} y={62} w={58} p={p} />
        <Skel x={102} y={76} w={44} p={p} />
        <Skel x={102} y={90} w={52} p={p} />
      </g>
      {/* FinOps: ledger bars */}
      <g className={a('in', 2)}>
        <Card x={300} y={26} w={160} h={104} p={p} />
        <path d="M318 112H442" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      {[
        [324, 26],
        [346, 40],
        [368, 32],
        [390, 50],
      ].map(([x, h], i) => (
        <rect key={x} x={x} y={112 - h} width={14} height={h} rx={2} fill={p.line} opacity={0.55} className={a('grow', 3 + (i > 1 ? 1 : 0))} />
      ))}
      <rect x={412} y={46} width={14} height={66} rx={2} fill={p.amber} className={a('grow', 5)} />
      {/* Engineering: agent graph */}
      <g className={a('in', 3)}>
        <Card x={20} y={210} w={160} h={104} p={p} />
        {[
          [56, 238],
          [56, 286],
          [144, 238],
          [144, 286],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <path d={`M100 262L${x} ${y}`} stroke={p.line} strokeWidth={1.75} opacity={0.7} />
            <rect x={x - 11} y={y - 9} width={22} height={18} rx={4} fill={p.ground} stroke={p.line} strokeWidth={1.75} />
          </g>
        ))}
        <circle cx={100} cy={262} r={13} fill={p.ground} stroke={p.amber} strokeWidth={2.5} />
        <circle cx={100} cy={262} r={4.5} fill={p.amber} />
      </g>
      {/* Posterra: platform stack */}
      <g className={a('in', 4)}>
        <Card x={300} y={210} w={160} h={104} p={p} />
        {[290, 274].map((y) => (
          <path key={y} d={`M380 ${y - 15} L424 ${y} L380 ${y + 15} L336 ${y} Z`} fill={p.ground} stroke={p.line} strokeWidth={1.75} />
        ))}
      </g>
      <path d="M380 243 L424 258 L380 273 L336 258 Z" fill={p.ground} stroke={p.amber} strokeWidth={2.25} className={a('in', 5)} />
      {/* connectors, then the hub */}
      {[
        [180, 82],
        [300, 82],
        [180, 258],
        [300, 258],
      ].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          d={`M${x} ${y}L${hub.x + (x < hub.x ? -20 : 20)} ${hub.y + (y < hub.y ? -20 : 20)}`}
          stroke={p.line}
          strokeWidth={2}
          opacity={0.6}
          pathLength={1}
          className={a('draw', 5)}
        />
      ))}
      <g className={a('pop', 6)}>
        <circle cx={hub.x} cy={hub.y} r={30} fill={p.ground} stroke={p.amber} strokeWidth={3} />
        <path d="M222 180H258" stroke={p.line} strokeWidth={1.25} opacity={0.6} />
      </g>
      <path d={gaussianPath(240, 7, { x0: 222, x1: 258, baseline: 180, height: 20 })} stroke={p.amber} strokeWidth={2.25} pathLength={1} className={a('draw', 7)} />
    </>
  );
}

/** Fractional AI leadership: a value/effort matrix with the chosen bet, and the roadmap that follows. */
function LeadershipScene() {
  const p = DARK;
  const dots: Array<[number, number, number]> = [
    [72, 256, 6], [104, 222, 8], [88, 140, 5], [128, 272, 7], [176, 236, 6], [76, 196, 6], [168, 150, 5], [228, 98, 7], [150, 104, 6],
  ];
  return (
    <>
      <g className={a('in', 1)}>
        <Card x={20} y={20} w={250} h={300} p={p} />
      </g>
      <path d="M50 290H248" stroke={p.line} strokeWidth={2} opacity={0.8} pathLength={1} className={a('draw', 1)} />
      <path d="M50 290V46" stroke={p.line} strokeWidth={2} opacity={0.8} pathLength={1} className={a('draw', 1)} />
      <path d="M149 290V46M50 168H248" stroke={p.line} strokeWidth={1.25} strokeDasharray="3 6" opacity={0.6} className={a('fade', 2)} />
      {dots.map(([x, y, r], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={p.line} opacity={0.55} className={a('pop', 2 + (i % 3))} />
      ))}
      <rect x={150} y={47} width={97} height={120} fill={p.amber} opacity={0.1} className={a('fade', 4)} />
      <circle cx={206} cy={112} r={20} stroke={p.amber} strokeWidth={1.5} strokeDasharray="3 5" className={a('fade', 5)} />
      <circle cx={206} cy={112} r={10} fill={p.amber} className={a('pop', 5)} />
      <Arrow d="M226 112 C 262 112, 270 70, 300 70" color={p.amberSoft} head="M292 64 L301 70 L292 76" width={2} dash="4 6" step={6} />
      <g className={a('in', 5)}>
        <Card x={300} y={20} w={160} h={300} p={p} />
      </g>
      <path d="M332 70V280" stroke={p.line} strokeWidth={2} opacity={0.5} pathLength={1} className={a('draw', 6)} />
      {[70, 140].map((y, i) => (
        <g key={y} className={a('in', 6 + i)}>
          <circle cx={332} cy={y} r={11} fill={p.line} opacity={0.9} />
          <Check x={332} y={y} s={0.9} color={p.ground} />
          <Skel x={354} y={y - 8} w={82} p={p} />
          <Skel x={354} y={y + 4} w={60} p={p} />
        </g>
      ))}
      <g className={a('pop', 8)}>
        <circle cx={332} cy={210} r={13} fill={p.ground} stroke={p.amber} strokeWidth={3} />
        <circle cx={332} cy={210} r={5} fill={p.amber} />
      </g>
      <g className={a('in', 8)}>
        <Skel x={354} y={202} w={86} p={p} amber />
        <Skel x={354} y={214} w={58} p={p} />
      </g>
      <g className={a('fade', 9)}>
        <circle cx={332} cy={280} r={11} fill={p.ground} stroke={p.line} strokeWidth={2} strokeDasharray="3 4" />
        <Skel x={354} y={272} w={70} p={p} />
        <Skel x={354} y={284} w={48} p={p} />
      </g>
    </>
  );
}

/** Agentic engineering: documents in, an agent that works with your systems, and a person approving what matters. */
function AgenticScene() {
  const p = DARK;
  const agent = { x: 214, y: 170 };
  const hex = Array.from({ length: 6 }, (_, i) => {
    const ang = (Math.PI / 3) * i + Math.PI / 6;
    return `${(agent.x + 40 * Math.cos(ang)).toFixed(1)} ${(agent.y + 40 * Math.sin(ang)).toFixed(1)}`;
  });
  return (
    <>
      {/* incoming documents */}
      {[0, 1, 2].map((i) => {
        const x = 22 + i * 10;
        const y = 112 - i * 10;
        return (
          <g key={i} className={a('in', 1 + i)}>
            <path d={`M${x} ${y} H${x + 64} L${x + 82} ${y + 18} V${y + 112} H${x} Z`} fill={p.card} stroke={i === 2 ? p.line : p.cardStroke} strokeWidth={1.5} />
            {i === 2 && (
              <>
                <path d={`M${x + 64} ${y} V${y + 18} H${x + 82}`} stroke={p.line} strokeWidth={1.5} />
                <Skel x={x + 12} y={y + 32} w={50} p={p} />
                <Skel x={x + 12} y={y + 46} w={58} p={p} />
                <Skel x={x + 12} y={y + 60} w={40} p={p} />
                <Skel x={x + 12} y={y + 74} w={54} p={p} />
              </>
            )}
          </g>
        );
      })}
      <Arrow d="M120 170 H164" color={p.line} head="M157 164 L165 170 L157 176" step={3} />
      {/* agent */}
      <g className={a('pop', 4)}>
        <path d={`M${hex.join(' L')} Z`} fill={p.ground} stroke={p.amber} strokeWidth={3} />
        {[
          [-12, -9], [12, -9], [0, 13],
        ].map(([dx, dy], i, arr) => (
          <g key={i}>
            <path d={`M${agent.x + dx} ${agent.y + dy} L${agent.x + arr[(i + 1) % 3][0]} ${agent.y + arr[(i + 1) % 3][1]}`} stroke={p.amberSoft} strokeWidth={1.75} />
            <circle cx={agent.x + dx} cy={agent.y + dy} r={5} fill={p.amber} />
          </g>
        ))}
      </g>
      {/* to business systems */}
      <Arrow d="M254 150 C 290 150, 300 84, 330 84" color={p.line} head="M322 78 L331 84 L322 90" step={5} />
      <Arrow d="M256 170 H330" color={p.line} head="M322 164 L331 170 L322 176" step={5} />
      <g className={a('in', 6)}>
        <path d="M352 62 a26 8 0 0 0 52 0 a26 8 0 0 0 -52 0 V102 a26 8 0 0 0 52 0 V62" fill={p.card} stroke={p.line} strokeWidth={1.75} />
        <path d="M352 82 a26 8 0 0 0 52 0" stroke={p.line} strokeWidth={1.25} opacity={0.6} />
      </g>
      <g className={a('in', 6)}>
        <Card x={340} y={140} w={120} h={64} p={p} />
        <path d="M340 156 H460" stroke={p.cardStroke} strokeWidth={1.5} />
        <circle cx={350} cy={148} r={2.5} fill={p.line} />
        <circle cx={359} cy={148} r={2.5} fill={p.line} />
        <Skel x={352} y={168} w={70} p={p} />
        <Skel x={352} y={182} w={92} p={p} />
      </g>
      {/* human approval for what matters */}
      <Arrow d="M236 204 C 252 250, 270 270, 300 270" color={p.amberSoft} head="M292 264 L301 270 L292 276" dash="4 6" step={6} />
      <g className={a('pop', 8)}>
        <path d="M332 240 L362 270 L332 300 L302 270 Z" fill={p.ground} stroke={p.amber} strokeWidth={2.5} />
        <Check x={332} y={270} s={1.3} color={p.amber} />
      </g>
      <Arrow d="M364 270 H396" color={p.line} head="M389 264 L397 270 L389 276" step={8} />
      <g className={a('in', 9)}>
        <Card x={400} y={246} w={60} h={48} p={p} />
        <Check x={430} y={270} s={1.2} color={p.line} />
      </g>
    </>
  );
}

/** Engagements: start small, build, then run, each step a larger commitment, the last one a repeating cycle. */
function StagesScene() {
  const p = DARK;
  return (
    <>
      <path d="M24 300H456" stroke={p.line} strokeWidth={1.5} opacity={0.4} className={a('fade', 1)} />
      <path d="M30 300 V258 H150 V198 H290 V128 H446 V300 Z" fill={p.line} opacity={0.07} className={a('fade', 2)} />
      <path d="M30 258 H150 V198 H290 V128 H446" stroke={p.line} strokeWidth={2.5} pathLength={1} className={a('draw', 1)} />
      {/* start */}
      <circle cx={90} cy={258} r={10} fill={p.line} className={a('pop', 2)} />
      <g className={a('in', 3)}>
        <Card x={44} y={176} w={92} h={52} p={p} />
        <Skel x={56} y={190} w={56} p={p} />
        <Skel x={56} y={204} w={40} p={p} />
      </g>
      {/* build */}
      <g className={a('pop', 4)}>
        <circle cx={220} cy={198} r={13} fill={p.ground} stroke={p.amber} strokeWidth={3} />
        <circle cx={220} cy={198} r={5} fill={p.amber} />
      </g>
      <g className={a('in', 5)}>
        <Card x={164} y={100} w={112} h={66} p={p} />
        <Skel x={176} y={114} w={70} p={p} />
        <Skel x={176} y={128} w={84} p={p} />
        <Skel x={176} y={142} w={50} p={p} />
      </g>
      {/* run: a repeating cycle */}
      <g className={a('pop', 6)}>
        <circle cx={368} cy={128} r={16} fill={p.amber} />
        <Check x={368} y={128} s={1.1} color={p.ground} />
      </g>
      <path d="M368 96 V112" stroke={p.amber} strokeWidth={1.5} strokeDasharray="2 4" className={a('fade', 7)} />
      <g className={a('in', 7)}>
        <Card x={296} y={34} w={144} h={62} p={p} accent />
        <Skel x={356} y={56} w={66} p={p} />
        <Skel x={356} y={70} w={48} p={p} />
      </g>
      <path d="M335 56 a12 12 0 1 0 4 14" stroke={p.amber} strokeWidth={2.5} pathLength={1} className={a('draw', 8)} />
      <path d="M333 50 L336 57 L329 59" stroke={p.amber} strokeWidth={2.5} className={a('fade', 9)} />
    </>
  );
}

function Factory({ cx, cy, color, s = 1 }: { cx: number; cy: number; color: string; s?: number }) {
  const k = (n: number) => n * s;
  return (
    <g stroke={color} strokeWidth={2}>
      <path d={`M${cx - k(20)} ${cy + k(16)} V${cy - k(4)} L${cx - k(10)} ${cy - k(12)} V${cy - k(4)} L${cx} ${cy - k(12)} V${cy - k(4)} L${cx + k(10)} ${cy - k(12)} V${cy + k(16)} Z`} />
      <path d={`M${cx + k(10)} ${cy + k(16)} H${cx + k(20)} V${cy - k(22)} H${cx + k(14)} V${cy - k(8)}`} />
      <path d={`M${cx - k(14)} ${cy + k(4)} h${k(5)} M${cx - k(4)} ${cy + k(4)} h${k(5)}`} />
    </g>
  );
}
function Bank({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={2}>
      <path d={`M${cx - 21} ${cy - 8} L${cx} ${cy - 21} L${cx + 21} ${cy - 8} Z`} />
      <path d={`M${cx - 14} ${cy - 3} V${cy + 11} M${cx - 5} ${cy - 3} V${cy + 11} M${cx + 5} ${cy - 3} V${cy + 11} M${cx + 14} ${cy - 3} V${cy + 11}`} />
      <path d={`M${cx - 21} ${cy + 16} H${cx + 21}`} />
    </g>
  );
}
function Briefcase({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={2}>
      <rect x={cx - 19} y={cy - 9} width={38} height={26} rx={3} />
      <path d={`M${cx - 7} ${cy - 9} V${cy - 15} H${cx + 7} V${cy - 9} M${cx - 19} ${cy + 2} H${cx + 19}`} />
    </g>
  );
}
function Bag({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={2}>
      <path d={`M${cx - 15} ${cy - 6} H${cx + 15} L${cx + 13} ${cy + 18} H${cx - 13} Z`} />
      <path d={`M${cx - 7} ${cy - 6} V${cy - 10} a7 7 0 0 1 14 0 V${cy - 6}`} />
    </g>
  );
}
function Storefront({ cx, cy, color }: { cx: number; cy: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={2}>
      <path d={`M${cx - 20} ${cy - 8} L${cx - 16} ${cy - 18} H${cx + 16} L${cx + 20} ${cy - 8}`} />
      <path d={`M${cx - 20} ${cy - 8} a5 4 0 0 0 10 0 a5 4 0 0 0 10 0 a5 4 0 0 0 10 0 a5 4 0 0 0 10 0`} />
      <path d={`M${cx - 17} ${cy - 4} V${cy + 17} H${cx + 17} V${cy - 4}`} />
      <path d={`M${cx - 5} ${cy + 17} V${cy + 5} H${cx + 5} V${cy + 17}`} />
    </g>
  );
}

/** Industries: one method at the center, five sectors around it. */
function IndustriesScene() {
  const p = DARK;
  const c = { x: 240, y: 172 };
  const R = 122;
  const tiles = [0, 1, 2, 3, 4].map((i) => {
    const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    return { x: c.x + R * Math.cos(ang), y: c.y + R * Math.sin(ang) * 0.98 };
  });
  const glyphs = [Factory, Bank, Bag, Storefront, Briefcase];
  return (
    <>
      {tiles.map((t, i) => (
        <path key={`l${i}`} d={`M${c.x} ${c.y}L${t.x.toFixed(1)} ${t.y.toFixed(1)}`} stroke={p.line} strokeWidth={1.5} strokeDasharray="4 6" opacity={0.6} className={a('fade', 3)} />
      ))}
      <circle cx={c.x} cy={c.y} r={44} fill={p.ground} stroke={p.amber} strokeWidth={3} className={a('pop', 1)} />
      <path d={`M${c.x - 28} ${c.y + 14}H${c.x + 28}`} stroke={p.line} strokeWidth={1.25} opacity={0.6} className={a('fade', 1)} />
      <path d={gaussianPath(c.x - 4, 18, { x0: c.x - 28, x1: c.x + 28, baseline: c.y + 14, height: 14 })} stroke={p.line} strokeWidth={1.5} strokeDasharray="3 4" className={a('fade', 2)} />
      <path d={gaussianPath(c.x, 9, { x0: c.x - 28, x1: c.x + 28, baseline: c.y + 14, height: 30 })} stroke={p.amber} strokeWidth={2.5} pathLength={1} className={a('draw', 3)} />
      {tiles.map((t, i) => {
        const G = glyphs[i];
        return (
          <g key={`t${i}`} className={a('in', 4 + i)}>
            <rect x={t.x - 36} y={t.y - 36} width={72} height={72} rx={10} fill={p.card} stroke={p.cardStroke} strokeWidth={1.5} />
            <G cx={t.x} cy={t.y} color={p.line} />
          </g>
        );
      })}
    </>
  );
}

/** Solutions: tangled inputs pass through one lens and come out as a clear choice. */
function SolutionsScene() {
  const p = DARK;
  return (
    <>
      {[64, 112, 170, 226, 278].map((y, i) => (
        <circle key={y} cx={24} cy={y} r={4} fill={p.line} opacity={0.8} className={a('pop', 1 + (i % 2))} />
      ))}
      {[
        { d: 'M24 64 C 104 64, 112 250, 214 170', o: 0.75, dash: undefined },
        { d: 'M24 112 C 86 112, 70 214, 128 214 S 176 138, 214 170', o: 0.5, dash: '3 6' },
        { d: 'M24 170 C 74 100, 112 92, 140 128 S 168 214, 214 170', o: 0.7, dash: undefined },
        { d: 'M24 226 C 98 226, 96 108, 160 120 S 196 160, 214 170', o: 0.5, dash: '3 6' },
        { d: 'M24 278 C 120 278, 132 150, 214 170', o: 0.75, dash: undefined },
      ].map((l) =>
        l.dash ? (
          <path key={l.d} d={l.d} stroke={p.line} strokeWidth={2} strokeDasharray={l.dash} opacity={l.o} className={a('fade', 3)} />
        ) : (
          <path key={l.d} d={l.d} stroke={p.line} strokeWidth={2} opacity={l.o} pathLength={1} className={a('draw', 2)} />
        ),
      )}
      <g className={a('pop', 4)}>
        <circle cx={240} cy={170} r={26} fill={p.ground} stroke={p.amber} strokeWidth={3} />
        <circle cx={240} cy={170} r={9} fill={p.amber} />
      </g>
      <path d="M266 170 H296" stroke={p.amber} strokeWidth={2.5} pathLength={1} className={a('draw', 5)} />
      {[78, 170, 262].map((y) => (
        <path
          key={y}
          d={`M296 170 C 312 170, 304 ${y}, 322 ${y}`}
          stroke={y === 170 ? p.amber : p.line}
          strokeWidth={y === 170 ? 2.5 : 1.75}
          opacity={y === 170 ? 1 : 0.6}
          pathLength={1}
          className={a('draw', 6)}
        />
      ))}
      {[50, 142, 234].map((y) => {
        const chosen = y === 142;
        return (
          <g key={y} className={chosen ? a('pop', 8) : a('in', 7)}>
            <Card x={322} y={y} w={140} h={56} p={p} accent={chosen} />
            <Skel x={336} y={y + 16} w={chosen ? 70 : 60} p={p} amber={chosen} />
            <Skel x={336} y={y + 30} w={chosen ? 92 : 80} p={p} />
            {chosen && (
              <>
                <circle cx={440} cy={y + 28} r={11} fill={p.amber} />
                <Check x={440} y={y + 28} s={0.95} color={p.ground} />
              </>
            )}
          </g>
        );
      })}
    </>
  );
}

/** Insights: a research report with its headline figure, the trend behind it, and a closer look. */
function InsightsScene() {
  const p = DARK;
  const bars = [44, 58, 72, 96, 120, 150];
  const pts = bars.map((h, i) => [262 + i * 30 + 9, 266 - h - 14] as const);
  return (
    <>
      <g className={a('in', 1)}>
        <Card x={24} y={30} w={190} h={280} p={p} />
        <Skel x={42} y={52} w={96} p={p} />
        <Skel x={42} y={66} w={70} p={p} />
        {[170, 184, 198, 212].map((y, i) => (
          <Skel key={y} x={42} y={y} w={[150, 130, 142, 96][i]} p={p} />
        ))}
      </g>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={46 + i * 22} y={286 - [20, 30, 26, 42][i]} width={14} height={[20, 30, 26, 42][i]} rx={2} fill={p.line} opacity={0.5} className={a('grow', 2)} />
      ))}
      <g className={a('pop', 3)}>
        <rect x={42} y={92} width={154} height={58} rx={6} fill={p.amber} opacity={0.12} />
        <rect x={54} y={106} width={64} height={16} rx={3} fill={p.amber} />
        <Skel x={54} y={130} w={120} p={p} />
      </g>
      <g className={a('in', 2)}>
        <Card x={240} y={56} w={216} h={226} p={p} />
        <path d="M256 266 H440" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      {bars.map((h, i) => (
        <rect key={i} x={262 + i * 30} y={266 - h} width={18} height={h} rx={2} fill={p.line} opacity={0.45} className={a('grow', 3 + Math.floor(i / 2))} />
      ))}
      <path d={`M${pts.map(([x, y]) => `${x} ${y}`).join(' L')}`} stroke={p.amber} strokeWidth={2.5} pathLength={1} className={a('draw', 6)} />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i === pts.length - 1 ? 5.5 : 3.5} fill={i === pts.length - 1 ? p.amber : p.dot} className={a('pop', i === pts.length - 1 ? 8 : 7)} />
      ))}
      <g className={a('pop', 9)}>
        <circle cx={228} cy={246} r={30} fill={p.ground} fillOpacity={0.7} stroke={p.amber} strokeWidth={3} />
        <path d="M207 267 L184 290" stroke={p.amber} strokeWidth={5} />
        <path d="M214 252 L224 240 L234 248 L244 234" stroke={p.amberSoft} strokeWidth={2} />
      </g>
    </>
  );
}

/** About: one accountable lead at the center, the core around it, and specialists who join as the work needs them. */
function TeamScene() {
  const p = DARK;
  const c = { x: 240, y: 170 };
  const at = (r: number, deg: number) => ({ x: c.x + r * Math.cos((deg * Math.PI) / 180), y: c.y + r * Math.sin((deg * Math.PI) / 180) * 0.92 });
  const inner = [-90, -18, 54, 126, 198].map((d) => at(84, d));
  const outer = [-54, 18, 90, 162, 234].map((d) => at(150, d));
  return (
    <>
      <circle cx={c.x} cy={c.y} r={84} stroke={p.line} strokeWidth={1} opacity={0.25} className={a('fade', 2)} />
      {inner.map((n, i) => (
        <path key={`ci${i}`} d={`M${c.x} ${c.y}L${n.x.toFixed(1)} ${n.y.toFixed(1)}`} stroke={p.line} strokeWidth={1.75} opacity={0.6} pathLength={1} className={a('draw', 2)} />
      ))}
      {outer.map((n, i) => {
        const from = inner[i];
        const to = inner[(i + 1) % inner.length];
        return (
          <g key={`co${i}`} stroke={p.line} strokeWidth={1.25} strokeDasharray="3 5" opacity={0.55} className={a('fade', 5 + (i % 2))}>
            <path d={`M${from.x.toFixed(1)} ${from.y.toFixed(1)}L${n.x.toFixed(1)} ${n.y.toFixed(1)}`} />
            <path d={`M${to.x.toFixed(1)} ${to.y.toFixed(1)}L${n.x.toFixed(1)} ${n.y.toFixed(1)}`} />
          </g>
        );
      })}
      {outer.map((n, i) => (
        <circle key={`o${i}`} cx={n.x} cy={n.y} r={12} fill={p.ground} stroke={p.line} strokeWidth={1.75} strokeDasharray="3 3" className={a('pop', 6 + (i % 3))} />
      ))}
      {inner.map((n, i) => (
        <circle key={`i${i}`} cx={n.x} cy={n.y} r={14} fill={p.card} stroke={p.line} strokeWidth={2} className={a('pop', 3 + (i % 2))} />
      ))}
      <circle cx={c.x} cy={c.y} r={30} stroke={p.amber} strokeWidth={1.5} strokeDasharray="3 5" className={a('fade', 2)} />
      <circle cx={c.x} cy={c.y} r={17} fill={p.amber} className={a('pop', 1)} />
    </>
  );
}

/** Training: one learning path, three rooms: the briefing, the workshop, the hands-on lab. */
function TrainingScene() {
  const p = DARK;
  const nodes = [
    { x: 90, y: 196 },
    { x: 240, y: 142 },
    { x: 390, y: 70 },
  ];
  return (
    <>
      {/* briefing: a presentation screen */}
      <g className={a('in', 1)}>
        <Card x={30} y={244} w={120} h={78} p={p} />
        <rect x={52} y={258} width={76} height={42} rx={3} stroke={p.line} strokeWidth={1.75} />
        <path d="M62 290 L78 278 L90 284 L114 266" stroke={p.amberSoft} strokeWidth={2} />
        <path d="M90 300 V310 M78 312 H102" stroke={p.line} strokeWidth={1.75} />
      </g>
      {/* workshop: notes on a wall */}
      <g className={a('in', 2)}>
        <Card x={180} y={244} w={120} h={78} p={p} />
        {[0, 1, 2].map((col) =>
          [0, 1].map((row) => (
            <rect
              key={`${col}-${row}`}
              x={198 + col * 30}
              y={258 + row * 26}
              width={22}
              height={20}
              rx={2}
              fill={col === 1 && row === 0 ? p.amber : p.line}
              opacity={col === 1 && row === 0 ? 0.9 : 0.45}
            />
          )),
        )}
      </g>
      {/* lab: code */}
      <g className={a('in', 3)}>
        <Card x={330} y={244} w={120} h={78} p={p} />
        <path d="M358 268 L346 283 L358 298 M422 268 L434 283 L422 298" stroke={p.line} strokeWidth={2.25} />
        <path d="M398 264 L382 302" stroke={p.amberSoft} strokeWidth={2.25} />
      </g>
      {nodes.map((n, i) => (
        <path key={`v${i}`} d={`M${n.x} ${n.y + 14} V244`} stroke={p.line} strokeWidth={1.25} strokeDasharray="3 5" opacity={0.6} className={a('fade', 4)} />
      ))}
      <path d="M40 222 C 120 196, 170 170, 240 142 S 360 86, 446 50" stroke={p.amber} strokeWidth={3} pathLength={1} className={a('draw', 4)} />
      {nodes.map((n, i) => (
        <g key={i} className={a('pop', 5 + i)}>
          <circle cx={n.x} cy={n.y} r={12} fill={p.ground} stroke={p.amber} strokeWidth={2.5} />
          <circle cx={n.x} cy={n.y} r={4.5} fill={p.amber} />
        </g>
      ))}
    </>
  );
}

const HERO_SCENES = {
  services: ServicesScene,
  leadership: LeadershipScene,
  agentic: AgenticScene,
  stages: StagesScene,
  industries: IndustriesScene,
  solutions: SolutionsScene,
  insights: InsightsScene,
  team: TeamScene,
  training: TrainingScene,
} as const;

export type HeroArtName = keyof typeof HERO_SCENES;
export const HERO_ART_NAMES = Object.keys(HERO_SCENES) as HeroArtName[];

/** Illustration on a navy panel. Builds once on load, or, with reveal, when scrolled into view (below-the-fold use). */
export function HeroArt({ name, className, reveal = false }: { name: HeroArtName; className?: string; reveal?: boolean }) {
  const [ref, revealClass] = useReveal<HTMLDivElement>();
  const Scene = HERO_SCENES[name];
  return (
    <div ref={reveal ? ref : undefined} className={`hero-art${reveal ? ` reveal${revealClass}` : ''}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <Svg viewBox="0 0 480 340" className={`hero-art__svg hero-art__svg--${name}`}>
        <Scene />
      </Svg>
    </div>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Industry illustrations (light, 400 x 220)
 * -------------------------------------------------------------------------------------------- */

function ManufacturingScene() {
  const p = LIGHT;
  const series: Array<[number, number]> = [
    [214, 150], [236, 138], [258, 146], [280, 124], [302, 130], [324, 108],
  ];
  return (
    <>
      <path d="M20 192 H380" stroke={p.cardStroke} strokeWidth={1.5} />
      <g className={a('in', 1)}>
        <Factory cx={88} cy={150} color={p.line} s={2.2} />
      </g>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M${112} ${86 - i * 12} a${10 + i * 8} ${10 + i * 8} 0 0 1 ${20 + i * 16} 0`}
          stroke={p.line}
          strokeWidth={1.75}
          opacity={0.75 - i * 0.2}
          transform={`translate(${-i * 8} 0)`}
          className={a('fade', 2 + i)}
        />
      ))}
      <path d="M150 70 C 170 70, 176 52, 196 52" stroke={p.line} strokeWidth={1.5} strokeDasharray="3 5" className={a('fade', 4)} />
      <g className={a('in', 2)}>
        <Card x={196} y={30} w={184} h={146} p={p} r={10} />
        <path d="M210 160 H366 M210 160 V46" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      <path d={`M${series.map(([x, y]) => `${x} ${y}`).join(' L')}`} stroke={p.line} strokeWidth={2.25} pathLength={1} className={a('draw', 4)} />
      {series.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r={3} fill={p.line} className={a('fade', 5)} />
      ))}
      <path d="M324 108 L346 92 L362 70" stroke={p.amber} strokeWidth={2.5} strokeDasharray="5 5" className={a('fade', 6)} />
      <path d="M352 160 V84" stroke={p.amber} strokeWidth={1.5} strokeDasharray="2 4" className={a('fade', 7)} />
      <circle cx={352} cy={84} r={7} fill={p.amber} className={a('pop', 7)} />
    </>
  );
}

function FinanceScene() {
  const p = LIGHT;
  return (
    <>
      {[0, 1, 2].map((i) => (
        <rect key={i} x={30 + i * 10} y={58 - i * 10} width={108} height={136} rx={6} fill={p.card} stroke={i === 2 ? p.line : p.cardStroke} strokeWidth={1.5} className={a('in', 1 + i)} />
      ))}
      <g className={a('fade', 3)}>
        {[66, 80, 94, 108, 122].map((y, i) => (
          <Skel key={y} x={64} y={y} w={[70, 56, 74, 48, 64][i]} p={p} />
        ))}
      </g>
      <rect x={64} y={142} width={40} height={8} rx={3} fill={p.amber} className={a('pop', 4)} />
      <path d="M200 66 L232 78 V112 C 232 136, 214 150, 200 156 C 186 150, 168 136, 168 112 V78 Z" fill={p.card} stroke={p.line} strokeWidth={2.25} className={a('pop', 4)} />
      <g className={a('fade', 6)}>
        <Check x={200} y={110} s={1.6} color={p.amber} />
      </g>
      <g className={a('in', 4)}>
        <Card x={262} y={40} w={118} h={150} p={p} r={10} />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={276} y={60 + i * 24} width={90} height={10} rx={3} fill={p.skel} />
        ))}
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={276}
          y={60 + i * 24}
          width={[34, 62, 48, 80, 28][i]}
          height={10}
          rx={3}
          fill={i === 3 ? p.amber : p.line}
          opacity={i === 3 ? 1 : 0.7}
          className={`ha-grow-x d${5 + (i === 3 ? 2 : 0)}`}
        />
      ))}
    </>
  );
}

function ProfessionalScene() {
  const p = LIGHT;
  return (
    <>
      <g className={a('in', 1)}>
        <rect x={24} y={76} width={96} height={66} rx={6} fill={p.card} stroke={p.line} strokeWidth={2} />
        <path d="M24 82 L72 116 L120 82" stroke={p.line} strokeWidth={2} />
      </g>
      <g className={a('fade', 2)}>
        {[
          [130, 92], [140, 116], [134, 134],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width={16} height={20} rx={2} fill={p.card} stroke={p.line} strokeWidth={1.25} opacity={0.55} transform={`rotate(${(i - 1) * 8} ${x + 8} ${y + 10})`} />
        ))}
      </g>
      <path d="M156 110 H186" stroke={p.line} strokeWidth={2} pathLength={1} className={a('draw', 3)} />
      <g className={a('pop', 3)}>
        <circle cx={210} cy={110} r={22} fill={p.card} stroke={p.amber} strokeWidth={3} />
        <circle cx={210} cy={110} r={7} fill={p.amber} />
      </g>
      {[46, 110, 174].map((y, i) => (
        <g key={y}>
          <path d={`M232 110 C 252 110, 248 ${y}, 270 ${y}`} stroke={i === 1 ? p.amber : p.line} strokeWidth={1.75} opacity={i === 1 ? 1 : 0.7} pathLength={1} className={a('draw', 4)} />
          <g className={i === 1 ? a('pop', 6) : a('in', 5)}>
            <path d={`M272 ${y - 20} H302 L310 ${y - 13} H372 V${y + 22} H272 Z`} fill={p.card} stroke={i === 1 ? p.amber : p.line} strokeWidth={1.75} />
            <Skel x={286} y={y - 2} w={i === 1 ? 64 : 52} p={p} />
            <Skel x={286} y={y + 9} w={40} p={p} />
          </g>
        </g>
      ))}
    </>
  );
}

function RetailScene() {
  const p = LIGHT;
  const boxes: Array<[number, number, number, boolean]> = [
    [38, 66, 30, false], [72, 70, 26, false], [102, 62, 34, true], [140, 70, 26, false],
    [38, 122, 26, false], [68, 116, 32, false], [104, 122, 26, false], [134, 118, 30, false],
    [38, 168, 36, false], [78, 174, 30, false], [112, 170, 34, true], [150, 176, 24, false],
  ];
  return (
    <>
      <path d="M28 40 V200 M180 40 V200 M28 96 H180 M28 148 H180 M28 200 H180" stroke={p.line} strokeWidth={2} className={a('fade', 1)} />
      {boxes.map(([x, top, w, hot], i) => {
        const shelf = top < 96 ? 96 : top < 148 ? 148 : 200;
        return (
          <rect
            key={i}
            x={x}
            y={top}
            width={w}
            height={shelf - top}
            rx={2}
            fill={hot ? p.amber : p.skel}
            stroke={hot ? p.amber : p.line}
            strokeWidth={1.25}
            opacity={hot ? 0.95 : 1}
            className={hot ? a('pop', 6) : a('grow', 2 + Math.floor(i / 4))}
          />
        );
      })}
      <g className={a('in', 2)}>
        <Card x={212} y={40} w={168} h={160} p={p} r={10} />
        <path d="M226 184 H366" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      {[40, 52, 46, 66, 60].map((h, i) => (
        <rect key={i} x={234 + i * 22} y={184 - h} width={14} height={h} rx={2} fill={p.line} opacity={0.7} className={a('grow', 3 + Math.floor(i / 2))} />
      ))}
      <rect x={344} y={100} width={14} height={84} rx={2} fill={p.amber} opacity={0.25} stroke={p.amber} strokeWidth={1.5} strokeDasharray="3 3" className={a('fade', 6)} />
      <path d="M241 136 L263 124 L285 130 L307 110 L329 116 L351 84" stroke={p.amber} strokeWidth={2.25} strokeDasharray="5 4" className={a('fade', 7)} />
    </>
  );
}

function SmallBusinessScene() {
  const p = LIGHT;
  return (
    <>
      <path d="M20 196 H380" stroke={p.cardStroke} strokeWidth={1.5} />
      <g className={a('in', 1)}>
        <path d="M48 96 V196 H166 V96" stroke={p.line} strokeWidth={2} />
        <rect x={62} y={118} width={44} height={36} rx={3} stroke={p.line} strokeWidth={1.75} />
        <path d="M120 196 V124 H152 V196" stroke={p.line} strokeWidth={2} />
        <circle cx={146} cy={162} r={2.5} fill={p.amber} />
      </g>
      <g className={a('in', 2)}>
        <path d="M40 86 L54 54 H160 L174 86" fill={p.card} stroke={p.line} strokeWidth={2} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${40 + i * 26.8} 86 a13.4 10 0 0 0 26.8 0`} fill={i % 2 ? p.card : p.skel} stroke={p.line} strokeWidth={2} />
        ))}
      </g>
      <g className={a('in', 3)}>
        <rect x={206} y={56} width={160} height={104} rx={8} fill={p.card} stroke={p.line} strokeWidth={2} />
        <path d="M190 176 H382 L370 160 H202 Z" fill={p.card} stroke={p.line} strokeWidth={2} />
        <path d="M224 140 H348" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      <path d="M228 132 L256 120 L280 124 L306 102 L330 96 L346 78" stroke={p.line} strokeWidth={2.25} pathLength={1} className={a('draw', 4)} />
      <circle cx={346} cy={78} r={6} fill={p.amber} className={a('pop', 7)} />
    </>
  );
}

const INDUSTRY_SCENES = {
  manufacturing: ManufacturingScene,
  'financial-services': FinanceScene,
  'professional-services': ProfessionalScene,
  'retail-distribution': RetailScene,
  smb: SmallBusinessScene,
} as const;

export const INDUSTRY_ART_IDS = Object.keys(INDUSTRY_SCENES);

/** Illustration card for an industry section; builds when scrolled into view. Renders nothing for an unknown id. */
export function IndustryArt({ id, className }: { id: string; className?: string }) {
  const [ref, revealClass] = useReveal<HTMLDivElement>();
  const Scene = (INDUSTRY_SCENES as Record<string, () => React.ReactElement>)[id];
  if (!Scene) return null;
  return (
    <div ref={ref} className={`industry-art reveal${revealClass}${className ? ` ${className}` : ''}`} aria-hidden="true">
      <Svg viewBox="0 0 400 220" className="industry-art__svg">
        <Scene />
      </Svg>
    </div>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Article header diagrams (light, 720 x 250): the article's method in one picture, left to right.
 * -------------------------------------------------------------------------------------------- */

/** Measure ROI first: a measured baseline, a decision rule agreed up front, a pilot that clears it, a decision. */
function RoiScene() {
  const p = LIGHT;
  const base = 196;
  return (
    <g transform="translate(28 0)">
      {/* 1. Baseline: a stopwatch over steady bars */}
      <g className={a('in', 1)}>
        <Card x={24} y={40} w={176} h={180} p={p} r={10} />
        <circle cx={70} cy={88} r={22} stroke={p.line} strokeWidth={2} />
        <path d="M70 60 V66 M64 58 H76 M70 88 L82 78" stroke={p.line} strokeWidth={2} />
        <Skel x={104} y={80} w={70} p={p} />
        <Skel x={104} y={94} w={50} p={p} />
        <path d={`M44 ${base} H180`} stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      {[46, 50, 44, 48].map((h, i) => (
        <rect key={i} x={54 + i * 32} y={base - h} width={18} height={h} rx={2} fill={p.line} opacity={0.35} className={a('grow', 2)} />
      ))}
      <Arrow d="M206 130 H246" head="M240 124 L247 130 L240 136" color={p.line} step={3} />
      {/* 2. Pilot: the decision rule is drawn first, then the pilot clears it */}
      <g className={a('in', 3)}>
        <Card x={254} y={20} w={232} h={210} p={p} r={10} />
        <path d={`M276 ${base} H466`} stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      <path d={`M276 ${base - 48} H466`} stroke={p.line} strokeWidth={1.5} strokeDasharray="4 6" opacity={0.6} className={a('fade', 4)} />
      <path d="M276 104 H466" stroke={p.line} strokeWidth={2} pathLength={1} className={a('draw', 4)} />
      {[46, 50].map((h, i) => (
        <rect key={i} x={290 + i * 36} y={base - h} width={22} height={h} rx={2} fill={p.line} opacity={0.35} className={a('grow', 5)} />
      ))}
      <rect x={362} y={base - 78} width={22} height={78} rx={2} fill={p.line} opacity={0.7} className={a('grow', 6)} />
      <rect x={398} y={base - 112} width={22} height={112} rx={2} fill={p.amber} className={a('grow', 7)} />
      <Arrow d="M492 130 H532" head="M526 124 L533 130 L526 136" color={p.line} step={7} />
      {/* 3. Decide, and write it down */}
      <g className={a('pop', 8)}>
        <circle cx={600} cy={108} r={42} fill={p.card} stroke={p.amber} strokeWidth={3} />
        <Check x={600} y={108} s={2.2} color={p.amber} />
      </g>
      <g className={a('in', 9)}>
        <Skel x={556} y={170} w={88} p={p} />
        <Skel x={566} y={184} w={68} p={p} />
        <Skel x={576} y={198} w={48} p={p} />
      </g>
    </g>
  );
}

/** Where AI money goes: every source through one gateway, then charged to the teams that use it, under budget. */
function MoneyScene() {
  const p = LIGHT;
  const gate = { x: 300, y: 125 };
  const ys = [42, 94, 146, 198];
  const bars = [150, 96, 168, 64];
  return (
    <>
      {/* Sources: chat, code, card and key */}
      {ys.map((y, i) => (
        <g key={y} className={a('in', 1 + (i > 1 ? 1 : 0))}>
          <Card x={24} y={y - 20} w={136} h={40} p={p} r={8} />
          <Skel x={70} y={y - 3} w={70} p={p} />
        </g>
      ))}
      <g stroke={p.line} strokeWidth={1.75} className={a('in', 1)}>
        <path d="M38 34 h22 a4 4 0 0 1 4 4 v8 a4 4 0 0 1 -4 4 h-12 l-6 5 v-5 h-4 a4 4 0 0 1 -4 -4 v-8 a4 4 0 0 1 4 -4 z" />
        <path d="M44 88 l-6 6 l6 6 M56 88 l6 6 l-6 6" />
      </g>
      <g stroke={p.line} strokeWidth={1.75} className={a('in', 2)}>
        <rect x={36} y={138} width={28} height={18} rx={3} />
        <path d="M36 144 H64" />
        <circle cx={44} cy={198} r={6} />
        <path d="M50 198 H64 M58 198 V204 M63 198 V202" />
      </g>
      {/* Every source through one gateway */}
      {ys.map((y) => (
        <path
          key={y}
          d={`M160 ${y} C 220 ${y}, 230 ${gate.y}, ${gate.x - 30} ${gate.y}`}
          stroke={p.line}
          strokeWidth={1.75}
          opacity={0.7}
          pathLength={1}
          className={a('draw', 3)}
        />
      ))}
      <g className={a('pop', 4)}>
        <path d={`M${gate.x} ${gate.y - 32} L${gate.x + 28} ${gate.y - 16} V${gate.y + 16} L${gate.x} ${gate.y + 32} L${gate.x - 28} ${gate.y + 16} V${gate.y - 16} Z`} fill={p.card} stroke={p.amber} strokeWidth={3} />
        <circle cx={gate.x} cy={gate.y} r={7} fill={p.amber} />
      </g>
      <Arrow d={`M${gate.x + 30} ${gate.y} H372`} head={`M366 ${gate.y - 6} L373 ${gate.y} L366 ${gate.y + 6}`} color={p.line} step={5} />
      {/* The ledger: each team's cost against its budget */}
      <g className={a('in', 5)}>
        <Card x={380} y={20} w={316} h={210} p={p} r={10} />
        <Skel x={400} y={38} w={96} p={p} />
      </g>
      {bars.map((w, i) => (
        <g key={i}>
          <g className={a('in', 6)}>
            <rect x={400} y={66 + i * 40} width={14} height={14} rx={3} fill={p.line} opacity={0.25 + i * 0.15} />
            <Skel x={422} y={70 + i * 40} w={36} p={p} />
          </g>
          <rect x={470} y={66 + i * 40} width={w} height={14} rx={3} fill={p.line} opacity={0.55} className={a('grow-x', 7)} />
        </g>
      ))}
      <path d="M660 58 V218" stroke={p.amber} strokeWidth={2} strokeDasharray="4 5" className={a('fade', 8)} />
    </>
  );
}

/** A one-page AI use policy: approved tools feed it, its five sections are checked, and it has an owner. */
function PolicyScene() {
  const p = LIGHT;
  const tools = [50, 125, 200];
  return (
    <g transform="translate(14 0)">
      {/* Tools people use: two approved, one not */}
      {tools.map((y, i) => (
        <g key={y} className={a('in', 1)}>
          <rect x={60} y={y - 24} width={120} height={48} rx={10} fill={p.card} stroke={p.cardStroke} strokeWidth={1.5} strokeDasharray={i === 2 ? '4 5' : undefined} />
          <circle cx={88} cy={y} r={11} stroke={p.line} strokeWidth={2} opacity={i === 2 ? 0.4 : 1} />
          <Skel x={108} y={y - 3} w={52} p={p} />
        </g>
      ))}
      {tools.slice(0, 2).map((y) => (
        <path key={y} d={`M180 ${y} C 220 ${y}, 228 ${y + (125 - y) * 0.4}, 262 ${y + (125 - y) * 0.4}`} stroke={p.line} strokeWidth={1.75} pathLength={1} className={a('draw', 2)} />
      ))}
      <path d="M180 200 H214 M206 192 l16 16 M222 192 l-16 16" stroke={p.line} strokeWidth={1.75} opacity={0.4} className={a('fade', 2)} />
      {/* The one-page policy */}
      <g className={a('in', 2)}>
        <Card x={264} y={14} w={196} h={224} p={p} r={10} />
        <rect x={284} y={32} width={110} height={10} rx={5} fill={p.line} opacity={0.8} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <g className={a('in', 3)}>
            <rect x={284} y={62 + i * 34} width={18} height={18} rx={4} stroke={p.line} strokeWidth={1.5} fill={p.card} />
            <Skel x={312} y={68 + i * 34} w={[112, 96, 120, 88, 104][i]} p={p} />
          </g>
          <path d={`M288 ${71 + i * 34} l4 4 l7 -8`} stroke={p.line} strokeWidth={2.2} pathLength={1} className={a('draw', 4 + (i > 2 ? 1 : 0))} />
        </g>
      ))}
      {/* An owner who keeps it current */}
      <path d="M460 125 H540" stroke={p.line} strokeWidth={1.75} pathLength={1} className={a('draw', 6)} />
      <g className={a('pop', 7)}>
        <path d="M590 74 L636 92 V124 C 636 152, 616 170, 590 180 C 564 170, 544 152, 544 124 V92 Z" fill={p.card} stroke={p.amber} strokeWidth={3} />
        <Check x={590} y={126} s={2} color={p.amber} />
      </g>
      <g className={a('in', 8)}>
        <circle cx={590} cy={206} r={7} stroke={p.line} strokeWidth={2} />
        <path d="M597 206 H624 M616 206 V213 M622 206 V211" stroke={p.line} strokeWidth={2} />
      </g>
    </g>
  );
}

/** A skill: one SKILL.md (name, description, numbered steps, a safety rule) read by several AI tools. */
function SkillScene() {
  const p = LIGHT;
  const tools = [52, 125, 198];
  return (
    <g transform="translate(14 0)">
      {/* The skill folder and its SKILL.md */}
      <g className={a('in', 1)}>
        <path d="M70 22 H140 L154 36 H300 A10 10 0 0 1 310 46 V228 A10 10 0 0 1 300 238 H80 A10 10 0 0 1 70 228 Z" fill={p.card} stroke={p.cardStroke} strokeWidth={1.5} />
        <rect x={92} y={52} width={64} height={8} rx={4} fill={p.line} opacity={0.85} />
        <Skel x={92} y={70} w={176} p={p} />
        <Skel x={92} y={82} w={140} p={p} />
        <path d="M92 100 H288" stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      {[0, 1, 2].map((i) => (
        <g key={i} className={a('in', 2 + i)}>
          <circle cx={100} cy={122 + i * 28} r={9} fill={p.ground} stroke={p.line} strokeWidth={1.5} />
          <circle cx={100} cy={122 + i * 28} r={3} fill={p.line} />
          <Skel x={118} y={119 + i * 28} w={[150, 124, 138][i]} p={p} />
        </g>
      ))}
      <g className={a('pop', 5)}>
        <path d="M100 200 L112 205 V214 C 112 222, 106 227, 100 230 C 94 227, 88 222, 88 214 V205 Z" fill={p.card} stroke={p.amber} strokeWidth={2} />
        <Skel x={118} y={211} w={96} p={p} amber />
      </g>
      {/* Read by every tool that supports the format */}
      {tools.map((y, i) => (
        <path key={y} d={`M310 130 C 380 130, 380 ${y}, 450 ${y}`} stroke={p.line} strokeWidth={1.75} pathLength={1} className={a('draw', 6 + i)} />
      ))}
      {tools.map((y, i) => (
        <g key={y} className={a('in', 7 + i)}>
          <Card x={450} y={y - 26} w={190} h={52} p={p} r={10} />
          <rect x={466} y={y - 12} width={24} height={24} rx={6} fill={p.ground} stroke={p.line} strokeWidth={1.5} />
          <path d={`M473 ${y - 3} l5 3 l-5 3`} stroke={p.line} strokeWidth={1.75} />
          <Skel x={502} y={y - 3} w={[86, 104, 72][i]} p={p} />
          <Check x={620} y={y} color={p.amber} />
        </g>
      ))}
    </g>
  );
}

const ARTICLE_SCENES = {
  'how-to-write-an-ai-skill': SkillScene,
  'measure-ai-roi-before-you-build': RoiScene,
  'where-does-your-ai-money-go': MoneyScene,
  'ai-use-policy-small-business': PolicyScene,
} as const;

export const ARTICLE_ART_SLUGS = Object.keys(ARTICLE_SCENES);

/** The diagram at the top of an article. Plays on load (it sits near the top of the page). */
export function ArticleArt({ slug }: { slug: string }) {
  const Scene = (ARTICLE_SCENES as Record<string, () => React.ReactElement>)[slug];
  if (!Scene) return null;
  return (
    <div className="article-art" aria-hidden="true">
      <Svg viewBox="0 0 720 250" className="article-art__svg">
        <Scene />
      </Svg>
    </div>
  );
}

/* ----------------------------------------------------------------------------------------------
 * Posterra pillars without a console screenshot (light, 480 x 300)
 * -------------------------------------------------------------------------------------------- */

/** Build: a catalog of approved parts, an agent assembled on a canvas, and a review before it goes live. */
function BuildScene() {
  const p = LIGHT;
  const nodes: Array<[number, number]> = [
    [176, 150],
    [272, 96],
    [272, 204],
    [372, 150],
  ];
  return (
    <>
      <g className={a('in', 1)}>
        <Card x={16} y={24} w={100} h={252} p={p} r={10} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <rect x={32} y={44 + i * 44} width={22} height={22} rx={5} fill={p.skel} />
            <Skel x={62} y={52 + i * 44} w={38} p={p} />
          </g>
        ))}
      </g>
      <g className={a('in', 2)}>
        <rect x={132} y={24} width={332} height={252} rx={10} fill={p.ground} stroke={p.cardStroke} strokeWidth={1.5} />
      </g>
      <path d="M118 66 C 140 66, 136 150, 146 150" stroke={p.line} strokeWidth={1.5} strokeDasharray="3 5" className={a('fade', 3)} />
      {[
        [0, 1],
        [0, 2],
        [1, 3],
        [2, 3],
      ].map(([f, t]) => (
        <path
          key={`${f}-${t}`}
          d={`M${nodes[f][0] + 30} ${nodes[f][1]} C ${nodes[f][0] + 60} ${nodes[f][1]}, ${nodes[t][0] - 60} ${nodes[t][1]}, ${nodes[t][0] - 30} ${nodes[t][1]}`}
          stroke={p.line}
          strokeWidth={1.75}
          pathLength={1}
          className={a('draw', 4)}
        />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i} className={a('in', 3)}>
          <rect x={x - 30} y={y - 18} width={60} height={36} rx={8} fill={p.card} stroke={p.line} strokeWidth={1.75} />
          <Skel x={x - 18} y={y - 3} w={36} p={p} />
        </g>
      ))}
      <g className={a('pop', 5)}>
        <circle cx={430} cy={246} r={20} fill={p.card} stroke={p.amber} strokeWidth={3} />
        <Check x={430} y={246} s={1.2} color={p.amber} />
      </g>
    </>
  );
}

/** Connect: apps and agents on one side, models and business systems on the other, one gateway between them. */
function ConnectScene() {
  const p = LIGHT;
  const gate = { x: 240, y: 150 };
  const left = [70, 150, 230];
  const right = [54, 118, 182, 246];
  return (
    <>
      {left.map((y, i) => (
        <g key={y} className={a('in', 1)}>
          <Card x={20} y={y - 24} w={100} h={48} p={p} r={8} />
          {i === 1 ? (
            <g>
              <circle cx={46} cy={y} r={10} stroke={p.line} strokeWidth={2} />
              <circle cx={46} cy={y} r={3.5} fill={p.line} />
            </g>
          ) : (
            <rect x={36} y={y - 10} width={20} height={20} rx={4} stroke={p.line} strokeWidth={2} />
          )}
          <Skel x={64} y={y - 3} w={40} p={p} />
        </g>
      ))}
      {left.map((y) => (
        <path key={y} d={`M120 ${y} C 170 ${y}, 170 ${gate.y}, ${gate.x - 32} ${gate.y}`} stroke={p.line} strokeWidth={1.75} pathLength={1} className={a('draw', 2)} />
      ))}
      <g className={a('pop', 3)}>
        <path d={`M${gate.x} ${gate.y - 34} L${gate.x + 30} ${gate.y - 17} V${gate.y + 17} L${gate.x} ${gate.y + 34} L${gate.x - 30} ${gate.y + 17} V${gate.y - 17} Z`} fill={p.card} stroke={p.amber} strokeWidth={3} />
        <circle cx={gate.x} cy={gate.y} r={7} fill={p.amber} />
      </g>
      {right.map((y) => (
        <path key={y} d={`M${gate.x + 32} ${gate.y} C 310 ${gate.y}, 310 ${y}, 360 ${y}`} stroke={p.line} strokeWidth={1.75} pathLength={1} className={a('draw', 4)} />
      ))}
      {right.map((y) => (
        <g key={y} className={a('in', 5)}>
          <Card x={360} y={y - 24} w={100} h={48} p={p} r={8} />
          <Skel x={406} y={y - 3} w={40} p={p} />
        </g>
      ))}
      <g stroke={p.line} strokeWidth={1.75} className={a('in', 5)}>
        {/* cloud model */}
        <path d="M378 62 h22 a7 7 0 0 0 0 -14 a10 10 0 0 0 -19 -2 a6 6 0 0 0 -3 16 z" />
        {/* local model server */}
        <rect x={378} y={108} width={22} height={9} rx={2} />
        <rect x={378} y={119} width={22} height={9} rx={2} />
        {/* business system database */}
        <ellipse cx={389} cy={174} rx={11} ry={4} />
        <path d="M378 174 V190 a11 4 0 0 0 22 0 V174" />
        {/* connector plug */}
        <path d="M383 236 V242 M395 236 V242 M379 242 H399 V248 a10 8 0 0 1 -20 0 Z M389 256 V260" />
      </g>
    </>
  );
}

const PILLAR_SCENES = { build: BuildScene, connect: ConnectScene } as const;

export const PILLAR_ART_IDS = Object.keys(PILLAR_SCENES);

/** Illustration for a Posterra pillar that has no console screenshot. Plays when scrolled into view. */
export function PillarArt({ id }: { id: string }) {
  const [ref, revealClass] = useReveal<HTMLDivElement>();
  const Scene = (PILLAR_SCENES as Record<string, () => React.ReactElement>)[id];
  if (!Scene) return null;
  return (
    <div ref={ref} className={`pillar-art reveal${revealClass}`} aria-hidden="true">
      <Svg viewBox="0 0 480 300" className="pillar-art__svg">
        <Scene />
      </Svg>
    </div>
  );
}

export default { HeroArt, IndustryArt, ArticleArt, PillarArt };
