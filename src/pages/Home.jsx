import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Camera,
  Cpu,
  Droplet,
  FileText,
  GraduationCap,
  Heart,
  Info,
  Leaf,
  Play,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import '/src/styles/home.css';

/* ------------------------------------------------------------------ */
/* Things you may want to change                                       */
/* ------------------------------------------------------------------ */

// The page draws all of its pictures itself (animated SVG), so it looks
// complete with no image files at all.
// To use real photos instead: add them to public/images/home/ and set
// USE_PHOTOS to true.
const USE_PHOTOS = false;

const IMAGES = {
  hero: '/images/home/hero-woman.jpg',
  analysis: '/images/home/feature-analysis.jpg',
  routine: '/images/home/feature-routine.jpg',
  learn: '/images/home/feature-learn.jpg',
  shelf: '/images/home/skincare-shelf.jpg',
  cta: '/images/home/cta-products.jpg',
};

// Adjust to your real routes.
const ROUTES = {
  analyze: '/analysis',
  routine: '/profile',
  progress: '/profile',
  education: '/skin-education',
  signup: '/signup',
};

const bg = (src) => (USE_PHOTOS ? { '--img': `url(${src})` } : undefined);

/* ------------------------------------------------------------------ */
/* Icons                                                               */
/* ------------------------------------------------------------------ */

// Small bar-chart icon, drawn inline so it never depends on lucide's naming.
function BarsIcon({ size = 24, strokeWidth = 1.8, ...rest }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      <path d="M6 20v-6M12 20V5M18 20v-10" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const highlights = [
  { icon: Leaf, label: 'AI Skin Analysis' },
  { icon: Cpu, label: 'Personalized Routine' },
  { icon: BarsIcon, label: 'Track Your Progress' },
  { icon: BookOpen, label: 'Learn About Skincare' },
];

const features = [
  {
    icon: Camera,
    title: 'AI Skin Analysis',
    description:
      'Upload a photo to explore estimated skin type and visible skin characteristics.',
    scene: 'scan',
    image: IMAGES.analysis,
    to: ROUTES.analyze,
  },
  {
    icon: Leaf,
    title: 'Personalized Routine',
    description: 'Discover general skincare guidance based on your skin profile.',
    scene: 'products',
    image: IMAGES.routine,
    to: ROUTES.routine,
  },
  {
    icon: BarsIcon,
    title: 'Track Your Progress',
    description:
      'Compare previous analyses over time and see how your skin improves.',
    scene: 'track',
    to: ROUTES.progress,
  },
  {
    icon: BookOpen,
    title: 'Learn & Explore',
    description: 'Understand skincare ingredients, routines and helpful habits.',
    scene: 'books',
    image: IMAGES.learn,
    to: ROUTES.education,
  },
];

const reasons = [
  {
    icon: Zap,
    title: 'Easy and Convenient',
    description: 'Get insights and recommendations in minutes.',
  },
  {
    icon: Leaf,
    title: 'Personalized for You',
    description: 'Skincare guidance based on your unique skin profile.',
  },
  {
    icon: GraduationCap,
    title: 'Educational and Supportive',
    description: 'Learn with trusted, easy-to-understand information.',
  },
];

const steps = [
  {
    icon: Camera,
    title: 'Upload Your Photo',
    description: 'Take or upload a clear photo of your face.',
  },
  {
    icon: Cpu,
    title: 'AI Analyzes Visible Characteristics',
    description: 'Our AI analyzes key visible skin characteristics.',
  },
  {
    icon: FileText,
    title: 'Explore Your Skin Profile',
    description: 'View your estimated skin type and insights.',
  },
  {
    icon: BarsIcon,
    title: 'Follow Your Routine & Track Progress',
    description: 'Get personalized guidance and track improvements over time.',
  },
];

// Values the "live" hero chips cycle through (sample data for illustration).
const SCORES = [76, 78, 81, 79, 83, 80];
const HYDRATION = [62, 64, 67, 65, 69, 66];

/* ------------------------------------------------------------------ */
/* Live-data hooks                                                     */
/* ------------------------------------------------------------------ */

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

// Steps through a list of values on a timer.
function useCycle(values, ms) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const id = setInterval(() => setIndex((n) => (n + 1) % values.length), ms);
    return () => clearInterval(id);
  }, [values, ms]);

  return values[index];
}

// Smoothly eases a number toward its target.
function useTween(target, duration = 900) {
  const [value, setValue] = useState(target);
  const latest = useRef(target);

  useEffect(() => {
    const from = latest.current;
    const start = performance.now();
    let frame;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - p) ** 3;
      latest.current = from + (target - from) * eased;
      setValue(latest.current);
      if (p < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, duration]);

  return value;
}

/* ------------------------------------------------------------------ */
/* Illustration building blocks                                        */
/* ------------------------------------------------------------------ */

function LeafShape({ x, y, r = 0, s = 1, fill = '#5b8a4f', delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className="sway" style={{ animationDelay: `${delay}s` }}>
        <path d="M0 0 C20 -34 78 -40 110 -6 C84 34 26 36 0 0Z" fill={fill} />
        <path
          d="M4 0 C40 -4 74 -10 104 -6"
          fill="none"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
}

function Daisy({ x, y, s = 1, delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g className="bob" style={{ animationDelay: `${delay}s` }}>
        {[0, 45, 90, 135].map((angle) => (
          <ellipse
            key={angle}
            rx="4.5"
            ry="13"
            fill="#fffdf7"
            stroke="#eadfd2"
            strokeWidth="0.6"
            transform={`rotate(${angle})`}
          />
        ))}
        <circle r="4.6" fill="#f2c14e" />
      </g>
    </g>
  );
}

function Sparkle({ x, y, s = 1, delay = 0 }) {
  return (
    <path
      className="twinkle"
      style={{ animationDelay: `${delay}s` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -9 C1 -3 3 -1 9 0 C3 1 1 3 0 9 C-1 3 -3 1 -9 0 C-3 -1 -1 -3 0 -9Z"
      fill="#fffaf0"
    />
  );
}

// Head-and-shoulders portrait, drawn in a 400 x 410 space.
function Portrait() {
  return (
    <g>
      {/* back hair */}
      <path
        d="M96 190 C80 90 140 36 205 40 C275 44 322 100 306 196 C300 250 316 290 290 312 L110 312 C84 290 104 250 96 190Z"
        fill="#4b2f28"
      />
      {/* shoulders + top */}
      <path
        d="M50 410 C62 342 128 318 200 316 C272 318 338 342 350 410Z"
        fill="#f1bfa5"
      />
      <path
        d="M104 410 C110 362 148 338 200 336 C252 338 290 362 296 410Z"
        fill="#fbefe4"
      />
      <path
        d="M150 346 C146 370 144 392 142 410 M250 346 C254 370 256 392 258 410"
        stroke="#f1d9c6"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* neck */}
      <path
        d="M172 280 L172 326 C188 344 212 344 228 326 L228 280Z"
        fill="#eab597"
      />
      {/* face */}
      <ellipse cx="200" cy="190" rx="70" ry="88" fill="#f6cdb4" />
      {/* fringe */}
      <path
        d="M128 156 C136 90 204 66 268 112 C240 102 192 106 162 150 C152 172 138 178 128 156Z"
        fill="#4b2f28"
      />
      {/* brows, closed eyes, nose, lips */}
      <path
        d="M160 176 q15 -10 31 -2 M210 174 q16 -8 31 2"
        stroke="#4b2f28"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M165 192 q13 10 27 0 M212 192 q13 10 27 0"
        stroke="#4b2f28"
        strokeWidth="3.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M202 202 q-7 22 3 28"
        stroke="#d49a82"
        strokeWidth="2.6"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M178 250 q22 18 44 0 q-22 -7 -44 0Z" fill="#e0766b" />
      <circle cx="158" cy="228" r="17" fill="#f08f84" opacity="0.35" />
      <circle cx="244" cy="228" r="17" fill="#f08f84" opacity="0.35" />
      {/* glow on cheek */}
      <ellipse cx="236" cy="168" rx="14" ry="22" fill="#fff" opacity="0.18" />
    </g>
  );
}

/* ------------------------------------------------------------------ */
/* Scenes                                                              */
/* ------------------------------------------------------------------ */

function HeroPortrait() {
  const id = useId().replace(/:/g, '');

  return (
    <svg
      className="scene"
      viewBox="0 0 400 410"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`hp-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe0d1" />
          <stop offset="1" stopColor="#f0b9a1" />
        </linearGradient>
        <radialGradient id={`hp-glow-${id}`} cx="0.35" cy="0.25" r="0.7">
          <stop offset="0" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="400" height="410" fill={`url(#hp-bg-${id})`} />
      <circle className="glow-pulse" cx="140" cy="110" r="190" fill={`url(#hp-glow-${id})`} />

      <LeafShape x={-10} y={250} r={-50} s={1.7} fill="#4f7a48" delay={0} />
      <LeafShape x={-6} y={330} r={-20} s={1.3} fill="#6c9a5e" delay={1.2} />
      <LeafShape x={410} y={270} r={-135} s={1.6} fill="#3f6b3a" delay={0.6} />
      <LeafShape x={400} y={350} r={-160} s={1.2} fill="#6c9a5e" delay={1.8} />

      <Portrait />

      <LeafShape x={52} y={392} r={-70} s={1.1} fill="#5b8a4f" delay={0.4} />
      <LeafShape x={350} y={396} r={-110} s={1} fill="#4f7a48" delay={1} />

      <Sparkle x={70} y={90} s={1.1} delay={0.2} />
      <Sparkle x={330} y={70} s={0.8} delay={1.1} />
      <Sparkle x={310} y={210} s={0.7} delay={2} />
    </svg>
  );
}

function ProductShelf({ view = 'full' }) {
  const id = useId().replace(/:/g, '');
  const g = (name) => `${name}-${id}`;
  const views = {
    full: '0 0 640 400',
    close: '170 70 320 240',
    cta: '240 50 400 340',
  };

  return (
    <svg
      className="scene"
      viewBox={views[view]}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fce6d8" />
          <stop offset="1" stopColor="#efbda4" />
        </linearGradient>
        <linearGradient id={g('stone')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8ebdf" />
          <stop offset="1" stopColor="#dfc6b3" />
        </linearGradient>
        <linearGradient id={g('glass')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f1e8de" />
          <stop offset="0.35" stopColor="#ffffff" />
          <stop offset="1" stopColor="#eadfd3" />
        </linearGradient>
        <linearGradient id={g('amber')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8f5321" />
          <stop offset="0.4" stopColor="#d79a4d" />
          <stop offset="1" stopColor="#7b4519" />
        </linearGradient>
        <linearGradient id={g('copper')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c07c58" />
          <stop offset="0.45" stopColor="#f0bf9f" />
          <stop offset="1" stopColor="#b26a47" />
        </linearGradient>
        <radialGradient id={g('glow')} cx="0.7" cy="0.25" r="0.65">
          <stop offset="0" stopColor="#fff" stopOpacity="0.85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="400" fill={`url(#${g('bg')})`} />
      <circle className="glow-pulse" cx="430" cy="110" r="230" fill={`url(#${g('glow')})`} />

      {/* back foliage */}
      <LeafShape x={250} y={300} r={-75} s={1.6} fill="#4f7a48" delay={0} />
      <LeafShape x={410} y={290} r={-110} s={1.5} fill="#3f6b3a" delay={0.8} />
      <LeafShape x={470} y={300} r={-60} s={1.4} fill="#6c9a5e" delay={1.5} />
      <LeafShape x={190} y={310} r={-120} s={1.1} fill="#6c9a5e" delay={2.1} />

      {/* podium */}
      <path
        d="M70 332 L70 366 C70 392 180 398 320 398 C460 398 570 392 570 366 L570 332Z"
        fill={`url(#${g('stone')})`}
      />
      <ellipse cx="320" cy="332" rx="250" ry="44" fill="#f6e7da" />
      <ellipse cx="320" cy="328" rx="236" ry="38" fill="#efdccb" />
      {[
        [150, 330],
        [230, 344],
        [330, 340],
        [430, 346],
        [510, 330],
        [380, 322],
        [190, 318],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill="#c9ad98" opacity="0.7" />
      ))}

      {/* tube */}
      <rect x="372" y="168" width="62" height="146" rx="10" fill={`url(#${g('glass')})`} />
      <rect x="372" y="164" width="62" height="10" rx="3" fill="#e5dacd" />
      <rect x="378" y="298" width="50" height="16" rx="4" fill="#f4e9dd" />
      <rect x="388" y="214" width="30" height="3" rx="1.5" fill="#d7c4b2" />
      <rect x="392" y="224" width="22" height="3" rx="1.5" fill="#e6d8c9" />

      {/* tall pump bottle */}
      <rect x="296" y="118" width="62" height="196" rx="18" fill={`url(#${g('glass')})`} />
      <rect x="318" y="94" width="18" height="28" rx="3" fill="#efe5da" />
      <rect x="306" y="74" width="44" height="22" rx="6" fill={`url(#${g('copper')})`} />
      <rect x="342" y="78" width="22" height="7" rx="3.5" fill={`url(#${g('copper')})`} />
      <rect x="311" y="176" width="34" height="3" rx="1.5" fill="#d9c8b7" />
      <rect x="315" y="186" width="26" height="3" rx="1.5" fill="#e8dccf" />
      <rect x="302" y="128" width="6" height="150" rx="3" fill="#fff" opacity="0.65" />

      {/* amber dropper */}
      <rect x="200" y="214" width="64" height="100" rx="14" fill={`url(#${g('amber')})`} />
      <rect x="220" y="196" width="24" height="22" rx="3" fill="#2e2a28" />
      <rect x="223" y="150" width="18" height="48" rx="8" fill="#3a3432" />
      <rect x="209" y="246" width="46" height="36" rx="4" fill="#fbf4ea" />
      <rect x="216" y="256" width="32" height="3" rx="1.5" fill="#cdb7a2" />
      <rect x="219" y="264" width="26" height="3" rx="1.5" fill="#e0d0be" />
      <rect x="207" y="222" width="5" height="86" rx="2.5" fill="#fff" opacity="0.28" />

      {/* small dropper */}
      <rect x="268" y="262" width="40" height="52" rx="10" fill={`url(#${g('amber')})`} />
      <rect x="280" y="248" width="16" height="16" rx="3" fill="#2e2a28" />
      <rect x="282" y="222" width="12" height="30" rx="6" fill="#3a3432" />

      {/* jar */}
      <rect x="446" y="282" width="112" height="34" rx="9" fill="#f6ede2" />
      <rect x="442" y="258" width="120" height="28" rx="8" fill={`url(#${g('copper')})`} />
      <rect x="452" y="262" width="100" height="5" rx="2.5" fill="#fff" opacity="0.4" />
      <rect x="486" y="296" width="32" height="3" rx="1.5" fill="#d9c8b7" />

      {/* flowers */}
      <path d="M150 300 C152 316 150 326 148 336" stroke="#5b8a4f" strokeWidth="2.4" fill="none" />
      <path d="M176 280 C178 306 176 322 172 338" stroke="#5b8a4f" strokeWidth="2.4" fill="none" />
      <path d="M580 268 C578 300 580 322 584 338" stroke="#5b8a4f" strokeWidth="2.4" fill="none" />
      <path d="M604 296 C602 316 604 330 606 340" stroke="#5b8a4f" strokeWidth="2.4" fill="none" />
      <Daisy x={150} y={296} s={1.1} delay={0} />
      <Daisy x={176} y={276} s={1.3} delay={0.7} />
      <Daisy x={128} y={322} s={0.8} delay={1.4} />
      <Daisy x={580} y={264} s={1.2} delay={0.4} />
      <Daisy x={604} y={292} s={1} delay={1.1} />

      {/* front foliage */}
      <LeafShape x={86} y={352} r={-35} s={1.2} fill="#4f7a48" delay={0.3} />
      <LeafShape x={560} y={356} r={-150} s={1.1} fill="#3f6b3a" delay={1.3} />

      <Sparkle x={360} y={60} s={1.2} delay={0} />
      <Sparkle x={520} y={150} s={0.9} delay={1} />
      <Sparkle x={250} y={110} s={0.8} delay={2} />
    </svg>
  );
}

function ScanScene() {
  const id = useId().replace(/:/g, '');

  return (
    <svg
      className="scene"
      viewBox="50 80 300 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sc-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdeee4" />
          <stop offset="1" stopColor="#f6cdbb" />
        </linearGradient>
        <linearGradient id={`sc-beam-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef7d74" stopOpacity="0" />
          <stop offset="1" stopColor="#ef7d74" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      <rect x="50" y="80" width="300" height="180" fill={`url(#sc-bg-${id})`} />
      <LeafShape x={52} y={240} r={-50} s={0.9} fill="#6c9a5e" delay={0} />
      <LeafShape x={352} y={250} r={-130} s={0.9} fill="#4f7a48" delay={1} />
      <Portrait />

      {/* scan frame */}
      <g fill="none" stroke="#ef6b60" strokeWidth="3" strokeLinecap="round">
        <path d="M122 120 V104 H138" />
        <path d="M278 120 V104 H262" />
        <path d="M122 270 V286 H138" />
        <path d="M278 270 V286 H262" />
      </g>

      {/* moving scan beam */}
      <g className="scan-beam">
        <rect x="118" y="-26" width="164" height="26" fill={`url(#sc-beam-${id})`} />
        <rect x="118" y="-1.5" width="164" height="3" rx="1.5" fill="#ef6b60" />
      </g>

      {/* detection points */}
      {[
        [158, 226],
        [242, 226],
        [200, 124],
        [200, 268],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle className="ping-ring" r="7" fill="none" stroke="#ef6b60" strokeWidth="1.6" style={{ animationDelay: `${i * 0.5}s` }} />
          <circle r="3.4" fill="#ef6b60" />
        </g>
      ))}

      <g className="blink-label">
        <rect x="258" y="92" width="84" height="22" rx="11" fill="#fffdf7" />
        <circle cx="272" cy="103" r="3.5" fill="#ef6b60" />
        <text x="281" y="107" fontSize="10.5" fontWeight="700" fill="#17382d">
          Analyzing…
        </text>
      </g>
    </svg>
  );
}

function BooksScene() {
  const id = useId().replace(/:/g, '');

  return (
    <svg
      className="scene"
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`bk-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdf0e5" />
          <stop offset="1" stopColor="#f5d4c2" />
        </linearGradient>
      </defs>
      <rect width="240" height="150" fill={`url(#bk-bg-${id})`} />

      <LeafShape x={14} y={128} r={-60} s={0.8} fill="#4f7a48" delay={0} />
      <LeafShape x={30} y={140} r={-20} s={0.6} fill="#6c9a5e" delay={1} />
      <LeafShape x={228} y={132} r={-130} s={0.8} fill="#3f6b3a" delay={0.5} />

      {/* book stack */}
      <g>
        <rect x="52" y="104" width="136" height="22" rx="3" fill="#8fa77f" />
        <rect x="56" y="108" width="128" height="3" fill="#fffdf7" opacity="0.5" />
        <rect x="56" y="118" width="128" height="3" fill="#fffdf7" opacity="0.35" />
        <rect x="62" y="82" width="120" height="22" rx="3" fill="#e7897c" />
        <rect x="66" y="86" width="112" height="3" fill="#fffdf7" opacity="0.5" />
        <rect x="66" y="96" width="112" height="3" fill="#fffdf7" opacity="0.35" />
        <g className="bob-slow">
          <rect x="70" y="62" width="104" height="20" rx="3" fill="#f3e3cf" stroke="#e1c9ad" />
          <rect x="74" y="66" width="96" height="2.6" fill="#d9bfa2" />
          <rect x="74" y="74" width="96" height="2.6" fill="#e5d0b8" />
        </g>
      </g>

      {/* flower sprig on the stack */}
      <path d="M150 62 C150 48 156 38 160 28" stroke="#5b8a4f" strokeWidth="2" fill="none" />
      <path d="M160 52 C170 50 176 44 180 38" stroke="#5b8a4f" strokeWidth="2" fill="none" />
      <Daisy x={160} y={26} s={0.9} delay={0.2} />
      <Daisy x={181} y={36} s={0.7} delay={1} />
      <Daisy x={142} y={44} s={0.6} delay={1.6} />

      <Sparkle x={40} y={40} s={0.9} delay={0.4} />
      <Sparkle x={208} y={70} s={0.7} delay={1.4} />
      <Sparkle x={100} y={30} s={0.6} delay={2.2} />
    </svg>
  );
}

function TrackScene() {
  const id = useId().replace(/:/g, '');
  const bars = [
    { x: 36, h: 20 },
    { x: 70, h: 32 },
    { x: 104, h: 46 },
    { x: 138, h: 62 },
    { x: 172, h: 82 },
  ];
  const line =
    'M48 90 C64 86 70 82 82 79 C100 73 106 68 116 63 C132 56 138 52 150 47 C165 41 172 34 184 27';

  return (
    <svg
      className="scene"
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Animated chart of a skin score rising over time"
    >
      <defs>
        <linearGradient id={`tr-bg-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fdeee4" />
          <stop offset="1" stopColor="#f9d6c8" />
        </linearGradient>
        <linearGradient id={`tr-bar-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef7d74" />
          <stop offset="1" stopColor="#f6b4a8" />
        </linearGradient>
      </defs>

      <rect width="240" height="150" fill={`url(#tr-bg-${id})`} />

      {[40, 66, 92].map((y) => (
        <line key={y} x1="22" x2="222" y1={y} y2={y} className="mini-grid" />
      ))}

      {bars.map((bar, i) => (
        <g key={bar.x} className="bar-breathe" style={{ animationDelay: `${i * 0.35}s` }}>
          <rect
            x={bar.x}
            y={118 - bar.h}
            width="24"
            height={bar.h}
            rx="4"
            fill={`url(#tr-bar-${id})`}
          />
        </g>
      ))}

      <g className="track-live">
        <path d={line} pathLength="1" className="track-line" />
        <g>
          <animateMotion
            dur="6s"
            repeatCount="indefinite"
            path={line}
            keyPoints="0;1;1"
            keyTimes="0;0.5;1"
            calcMode="linear"
          />
          <circle className="track-ping" r="6" />
          <circle r="4.2" className="track-dot" />
        </g>
      </g>

      {['W1', 'W2', 'W3', 'W4', 'W5'].map((label, i) => (
        <text key={label} x={48 + i * 34} y="136" textAnchor="middle" className="mini-text">
          {label}
        </text>
      ))}

      <g className="chip-bob">
        <rect x="176" y="8" width="52" height="20" rx="10" fill="#fffdf7" />
        <text x="202" y="22" textAnchor="middle" fontSize="10" fontWeight="700" fill="#2f7a55">
          +18 pts
        </text>
      </g>
    </svg>
  );
}

function FeatureScene({ type }) {
  if (type === 'scan') return <ScanScene />;
  if (type === 'products') return <ProductShelf view="close" />;
  if (type === 'track') return <TrackScene />;
  return <BooksScene />;
}

/* ------------------------------------------------------------------ */
/* Live hero chips                                                     */
/* ------------------------------------------------------------------ */

const WAVE = (() => {
  let d = '';
  for (let x = 0; x <= 220; x += 5) {
    const t = (x / 110) * Math.PI * 2;
    const y = 17 - 8 * Math.sin(t * 2) - 3 * Math.sin(t * 5 + 1);
    d += `${x ? 'L' : 'M'}${x},${y.toFixed(1)} `;
  }
  return d;
})();

function ScoreChip() {
  const score = useTween(useCycle(SCORES, 2600));

  return (
    <div className="live-chip chip-score" aria-label="Sample live skin score">
      <div className="chip-top">
        <span className="chip-label">Skin Score</span>
        <span className="live-badge">
          <i /> LIVE
        </span>
      </div>
      <strong className="chip-value">
        {Math.round(score)}
        <small>/100</small>
      </strong>
      <div className="chip-bar">
        <span style={{ width: `${score}%` }} />
      </div>
    </div>
  );
}

function HydrationChip() {
  const value = useTween(useCycle(HYDRATION, 3100));

  return (
    <div className="live-chip chip-hydra" aria-label="Sample live hydration level">
      <div className="chip-top">
        <span className="chip-label">
          <Droplet size={13} strokeWidth={2} /> Hydration
        </span>
        <b className="chip-percent">{Math.round(value)}%</b>
      </div>
      <svg viewBox="0 0 110 34" className="chip-wave" aria-hidden="true">
        <g className="wave-scroll">
          <path d={WAVE} />
        </g>
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

function Home() {
  const rootRef = useRef(null);

  // Scroll reveal: elements with data-reveal fade up when they enter the view.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    root.classList.add('is-ready');
    const items = root.querySelectorAll('[data-reveal]');

    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="home-page" ref={rootRef}>
      {/* ---------- Hero ---------- */}
      <section className="home-hero" id="home" aria-label="Introduction">
        {['a', 'b', 'c', 'd', 'e', 'f'].map((key, i) => (
          <Leaf
            key={key}
            className={`deco-leaf drift drift-${key}`}
            size={[170, 120, 90, 70, 110, 80][i]}
            strokeWidth={0.7}
            aria-hidden="true"
          />
        ))}

        <div className="home-container hero-layout">
          <div className="hero-copy" data-reveal>
            <p className="section-label">YOUR PERSONALIZED SKINCARE COMPANION</p>

            <h1>
              <span className="h1-line">Understand</span>
              <span className="h1-line">Your Skin.</span>
              <span className="h1-line h1-accent">Nourish It Better.</span>
            </h1>

            <p className="hero-description">
              Discover your skin profile with AI-powered analysis, personalized
              skincare guidance, and progress tracking — all in one place.
            </p>

            <div className="hero-actions">
              <Link to={ROUTES.analyze} className="home-button">
                Analyze My Skin
                <ArrowRight size={16} />
              </Link>

              <a href="#how-it-works" className="home-button home-button-outline">
                <span className="play-badge" aria-hidden="true">
                  <Play size={10} fill="currentColor" strokeWidth={0} />
                </span>
                How It Works
              </a>
            </div>

            <ul className="hero-highlights">
              {highlights.map((item, i) => {
                const Icon = item.icon;

                return (
                  <li key={item.label} style={{ '--i': i }}>
                    <Icon size={22} strokeWidth={1.5} />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hero-visual-wrap" data-reveal style={{ '--d': '160ms' }}>
            <span className="hero-blob-back" aria-hidden="true" />
            <span className="hero-ring" aria-hidden="true" />

            <div
              className="hero-visual"
              style={bg(IMAGES.hero)}
              role="img"
              aria-label="Illustration of a woman with glowing, healthy skin"
            >
              {!USE_PHOTOS && <HeroPortrait />}
            </div>

            <Leaf className="hero-leaf hero-leaf-a" size={92} strokeWidth={0.8} aria-hidden="true" />
            <Leaf className="hero-leaf hero-leaf-b" size={64} strokeWidth={0.8} aria-hidden="true" />

            <ScoreChip />
            <HydrationChip />

            <p className="hero-script">
              Skincare
              <br />
              made simpler
              <br />
              with AI.
              <Heart size={18} strokeWidth={1.4} aria-hidden="true" />
            </p>
          </div>
        </div>

        <svg
          className="hero-wave"
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,80 L0,46 C260,4 520,0 760,26 C1040,56 1250,60 1440,22 L1440,80 Z" />
        </svg>
      </section>

      {/* ---------- Features ---------- */}
      <section className="home-features" id="features">
        <div className="home-container">
          <div className="center-heading" data-reveal>
            <p className="section-label">OUR FEATURES</p>
            <h2 className="section-title">Everything You Need for Healthier Skin</h2>
            <p className="section-copy">
              Simple, powerful tools to understand your skin and build a
              routine that works for you.
            </p>
          </div>

          <ul className="feature-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <li
                  key={feature.title}
                  data-reveal
                  style={{ '--d': `${index * 90}ms` }}
                >
                  <Link to={feature.to} className="feature-card">
                    <div className="feature-media" style={bg(feature.image)}>
                      {(!USE_PHOTOS || feature.scene === 'track') && (
                        <FeatureScene type={feature.scene} />
                      )}
                      <span className="feature-icon">
                        <Icon size={20} strokeWidth={1.7} />
                      </span>
                    </div>

                    <div className="feature-text">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------- Why DermaNourish ---------- */}
      <section className="home-why" id="about">
        <div className="why-layout">
          <div
            className="why-visual"
            style={bg(IMAGES.shelf)}
            role="img"
            aria-label="Skincare products arranged on a stone tray with flowers"
            data-reveal
          >
            {!USE_PHOTOS && <ProductShelf view="full" />}
          </div>

          <div className="why-copy" data-reveal style={{ '--d': '120ms' }}>
            <p className="section-label">WHY DERMANOURISH?</p>
            <h2 className="section-title">
              A Smarter Way to
              <br />
              Care for Your Skin
            </h2>
            <p className="section-copy">
              We combine advanced AI technology with skincare education to
              help you make more informed skincare choices — for healthier,
              happier skin.
            </p>

            <ul className="why-list">
              {reasons.map((reason) => {
                const Icon = reason.icon;

                return (
                  <li key={reason.title}>
                    <span className="why-icon">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <div>
                      <strong>{reason.title}</strong>
                      <span>{reason.description}</span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="home-steps" id="how-it-works">
        <Leaf className="deco-leaf drift drift-steps-l" size={130} strokeWidth={0.7} aria-hidden="true" />
        <Leaf className="deco-leaf drift drift-steps-r" size={130} strokeWidth={0.7} aria-hidden="true" />

        <div className="home-container">
          <div className="center-heading" data-reveal>
            <p className="section-label">HOW IT WORKS</p>
            <h2 className="section-title">Your Skincare Journey in 4 Simple Steps</h2>
            <p className="section-copy">From a photo to a personalized routine — it’s that easy.</p>
          </div>

          <ol className="steps-list">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <li
                  className="step-item"
                  key={step.title}
                  data-reveal
                  style={{ '--d': `${index * 100}ms`, '--i': index }}
                >
                  <span className="step-icon">
                    <Icon size={26} strokeWidth={1.5} />
                  </span>
                  <span className="step-number">{String(index + 1).padStart(2, '0')}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ---------- Privacy ---------- */}
      <section className="home-privacy" aria-label="Privacy">
        <div className="home-container">
          <div className="privacy-banner" data-reveal>
            <span className="privacy-badge" aria-hidden="true">
              <ShieldCheck size={38} strokeWidth={1.3} />
            </span>

            <div className="privacy-copy">
              <h2>Your Skin Journey, Your Privacy</h2>
              <p>
                Your facial images and analysis history are yours. We give you
                clear control over your data and never share it without your
                permission.
              </p>
            </div>

            <p className="privacy-note">
              <Info size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>
                AI results provide informational skincare guidance and are not
                a medical diagnosis.
              </span>
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Final CTA ---------- */}
      <section className="home-cta">
        <div className="home-container">
          <div className="cta-card" data-reveal>
            <div className="cta-copy">
              <h2>
                Ready to Understand
                <br />
                Your Skin Better?
              </h2>
              <p>Start your personalized skincare journey with DermaNourish.</p>

              <Link to={ROUTES.signup} className="home-button">
                Start Your Skin Journey
                <ArrowRight size={16} />
              </Link>
            </div>

            <div
              className="cta-visual"
              style={bg(IMAGES.cta)}
              role="img"
              aria-label="Skincare bottles and a jar with flowers"
            >
              {!USE_PHOTOS && <ProductShelf view="cta" />}
            </div>

            <Sparkles className="cta-spark" size={22} strokeWidth={1.4} aria-hidden="true" />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;