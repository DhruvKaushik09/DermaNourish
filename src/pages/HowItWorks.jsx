import { useEffect, useRef, useState } from "react";
import { MotionConfig, animate, motion, useInView } from "framer-motion";
import '/src/styles/howitworks.css';

/**
 * "How It Works" – four animated steps.
 * npm i framer-motion
 * Loops (float, pulse, rotate, leaves) run forever; everything else plays once
 * when the section scrolls into view. Reduced-motion users get a static layout.
 */

const FOREST = "#0b3b36";
const GREEN = "#6f8a5c";
const CORAL = "#e8665d";
const PIVOT = { transformBox: "fill-box", transformOrigin: "center" };
const LOOP = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: "easeInOut" });
const EASE = [0.2, 0.7, 0.2, 1];

/* ---------- Step 1: floating phone + pulsing upload arrow ---------- */
function Phone() {
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      {[["M14 30l6 5", 0], ["M24 20l3 8", 0.3], ["M36 15v7", 0.6]].map(([d, delay]) => (
        <motion.path key={d} d={d} stroke={CORAL} strokeWidth="3" strokeLinecap="round"
          animate={{ opacity: [0.2, 1, 0.2] }} transition={LOOP(2, delay)} />
      ))}
      <motion.g animate={{ y: [0, -6, 0] }} transition={LOOP(4)}>
        <rect x="36" y="14" width="48" height="94" rx="10" fill="#fffaf6" stroke={FOREST} strokeWidth="3" />
        <rect x="52" y="14" width="16" height="5" rx="2.5" fill={FOREST} />
        <circle cx="60" cy="52" r="17" fill="#ecdccf" />
        <path d="M46 58c-3-18 7-26 14-26s17 8 14 26c-2 8-7 11-14 11s-12-3-14-11Z" fill="#6b3a2a" />
        <ellipse cx="60" cy="55" rx="9" ry="11" fill="#f6d2bf" />
        <path d="M42 38v-6h6M78 38v-6h-6M42 70v6h6M78 70v6h-6" fill="none" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />
        <motion.circle cx="60" cy="92" r="9" fill="none" stroke={CORAL} strokeWidth="2" style={PIVOT}
          animate={{ scale: [1, 1.9], opacity: [0.6, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }} />
        <motion.g style={PIVOT} animate={{ scale: [1, 1.15, 1] }} transition={LOOP(1.8)}>
          <circle cx="60" cy="92" r="9" fill={CORAL} />
          <path d="M60 97V87M55.500 91.500 60 87l4.500 4.500" stroke="#fff" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </motion.g>
      </motion.g>
    </svg>
  );
}

/* ---------- Step 2: AI chip with rotating scan rings ---------- */
function Chip() {
  const pins = [46, 60, 74];
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <motion.circle cx="60" cy="60" r="57" fill="none" stroke={GREEN} strokeWidth="3" strokeLinecap="round"
        strokeDasharray="70 50 30 208" opacity=".55" style={PIVOT}
        animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
      <motion.circle cx="60" cy="60" r="51" fill="none" stroke={GREEN} strokeWidth="1.500" strokeLinecap="round"
        strokeDasharray="14 22" opacity=".4" style={PIVOT}
        animate={{ rotate: -360 }} transition={{ duration: 16, repeat: Infinity, ease: "linear" }} />
      {[
        pins.map((y) => [28, y, 38, y]),
        pins.map((x) => [x, 28, x, 38]),
        pins.map((y) => [82, y, 92, y]),
        pins.map((x) => [x, 82, x, 92]),
      ].map((side, i) => (
        <motion.g key={i} stroke={GREEN} strokeWidth="2" strokeLinecap="round"
          animate={{ opacity: [1, 0.35, 1] }} transition={LOOP(2.4, i * 0.5)}>
          {side.map(([x1, y1, x2, y2]) => <line key={`${x1}${y1}`} x1={x1} y1={y1} x2={x2} y2={y2} />)}
        </motion.g>
      ))}
      <rect x="38" y="38" width="44" height="44" rx="9" fill="#fffaf6" stroke={GREEN} strokeWidth="4" />
      <text x="60" y="68" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="22" fill={FOREST}>AI</text>
      <motion.line x1="44" x2="76" stroke={CORAL} strokeWidth="2" strokeLinecap="round" opacity=".7"
        animate={{ y1: [44, 76, 44], y2: [44, 76, 44] }} transition={LOOP(3)} />
    </svg>
  );
}

/* ---------- Step 3: skin profile – counting score + filling bars ---------- */
function Profile({ active, delay }) {
  const [score, setScore] = useState(0);
  useEffect(() => {
    if (!active) return;
    const c = animate(0, 78, { duration: 1.6, delay, ease: "easeOut", onUpdate: (v) => setScore(Math.round(v)) });
    return () => c.stop();
  }, [active, delay]);

  const C = 69.1; // circumference for r = 11
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="12" y="24" width="96" height="72" rx="9" fill="#fffaf6" stroke="#ecdcd0" strokeWidth="2" />
      <circle cx="35" cy="46" r="13" fill="#efe3d4" />
      <path d="M26 50c-2-12 5-18 9-18s11 6 9 18c-1 5-4 7-9 7s-8-2-9-7Z" fill="#6b3a2a" />
      <ellipse cx="35" cy="48" rx="6" ry="7.500" fill="#f6d2bf" />
      {[36, 44, 52].map((y, i) => <rect key={y} x="58" y={y - 2} width={38 - i * 8} height="4" rx="2" fill="#eadfd3" />)}
      <g transform="rotate(-90 35 78)">
        <circle cx="35" cy="78" r="11" fill="none" stroke="#f0d9cb" strokeWidth="5" />
        <motion.circle cx="35" cy="78" r="11" fill="none" stroke={CORAL} strokeWidth="5" strokeLinecap="round"
          strokeDasharray={C} initial={{ strokeDashoffset: C }}
          animate={{ strokeDashoffset: active ? C * 0.22 : C }} transition={{ duration: 1.6, delay, ease: "easeOut" }} />
      </g>
      <text x="35" y="81.500" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="9" fill={FOREST}>{score}</text>
      {[[72, GREEN, 34], [82, CORAL, 24]].map(([y, color, w], i) => (
        <g key={y}>
          <rect x="56" y={y} width="42" height="4.500" rx="2.200" fill="#eadfd3" />
          <motion.rect x="56" y={y} height="4.500" rx="2.200" fill={color} initial={{ width: 0 }}
            animate={{ width: active ? w : 0 }} transition={{ duration: 1.2, delay: delay + 0.3 + i * 0.25, ease: "easeOut" }} />
        </g>
      ))}
    </svg>
  );
}

/* ---------- Step 4: checkmarks appear, graph grows ---------- */
function Calendar({ active, delay }) {
  const draw = (d, extra) => ({
    d, initial: { pathLength: 0 }, animate: { pathLength: active ? 1 : 0 },
    transition: { duration: 0.6, ease: "easeOut", delay: delay + extra },
  });
  const star = (x, y, s, d) => (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <motion.path d="M0-7 1.800-1.800 7 0 1.800 1.800 0 7-1.800 1.800-7 0-1.800-1.800Z" fill="#f4bf5a" style={PIVOT}
        animate={{ scale: [1, 1.35, 1], rotate: [0, 20, 0], opacity: [0.8, 1, 0.8] }} transition={LOOP(2.4, d)} />
    </g>
  );
  return (
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <rect x="16" y="22" width="88" height="86" rx="8" fill="#fffaf6" stroke={FOREST} strokeWidth="3" />
      <path d="M16 30a8 8 0 0 1 8-8h72a8 8 0 0 1 8 8v12H16Z" fill={CORAL} />
      <rect x="34" y="14" width="5" height="14" rx="2.500" fill={FOREST} />
      <rect x="81" y="14" width="5" height="14" rx="2.500" fill={FOREST} />
      <motion.path {...draw("M25 58l5 5 9-10", 0.2)} fill="none" stroke={GREEN} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path {...draw("M25 80l5 5 9-10", 0.7)} fill="none" stroke={GREEN} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="45" y="56" width="40" height="4" rx="2" fill="#eadfd3" />
      <rect x="45" y="78" width="26" height="4" rx="2" fill="#eadfd3" />
      {[[62, 10], [72, 16], [82, 22]].map(([x, h], i) => (
        <motion.rect key={x} x={x} y={98 - h} width="7" height={h} rx="1.500" fill={i === 2 ? GREEN : "#a9b98f"}
          style={{ transformBox: "fill-box", transformOrigin: "bottom" }} initial={{ scaleY: 0 }}
          animate={{ scaleY: active ? 1 : 0 }} transition={{ duration: 0.6, ease: EASE, delay: delay + 1 + i * 0.15 }} />
      ))}
      <motion.path {...draw("M58 80 70 70l8 4 18-18", 1.5)} fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <motion.path {...draw("M88 56h8v8", 2)} fill="none" stroke={CORAL} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {star(110, 26, 1, 0)}
      {star(104, 8, 0.7, 0.8)}
    </svg>
  );
}

/* ---------- section ---------- */
const STEPS = [
  { title: "Upload Your Photo", text: "Take or upload a clear photo of your face.", tone: "pink", Art: Phone },
  { title: "AI Analyzes Visible Characteristics", text: "Our AI studies your photo to understand key skin details like texture, tone, and concerns.", tone: "green", Art: Chip },
  { title: "Explore Your Skin Profile", text: "Get a clear, personalized view of your skin type, score, and key insights.", tone: "pink", Art: Profile },
  { title: "Follow Your Routine & Track Progress", text: "Use your personalized routine and see real improvements over time.", tone: "green", Art: Calendar },
];
const stepDelay = (i) => 0.2 + i * 0.75;

const Leaf = ({ className, filled }) => (
  <svg className={`hiw-leaf ${className}`} viewBox="0 0 120 200" aria-hidden="true"
    fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={filled ? 0 : 2.500} strokeLinecap="round">
    <path d="M60 8c40 30 56 70 40 110-12 30-40 40-60 28-22-14-18-52 20-138Z" />
    <path d="M52 192c2-30 6-50 14-74" stroke={filled ? "#fdf4ec" : "currentColor"} strokeWidth="2" fill="none" />
  </svg>
);

export default function HowItWorks() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <MotionConfig reducedMotion="user">
      <section className="hiw" aria-labelledby="hiw-title">
        <Leaf className="hiw-leaf--tl" />
        <Leaf className="hiw-leaf--tr" />
        <Leaf className="hiw-leaf--bl" filled />
        <Leaf className="hiw-leaf--br" filled />

        <motion.header className="hiw-head" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: EASE }}>
          <h2 id="hiw-title">How It <span>Works</span></h2>
          <p>Get your personalized skin journey in four simple steps.</p>
        </motion.header>

        <ol className="hiw-steps" ref={ref}>
          {STEPS.map(({ title, text, tone, Art }, i) => (
            <motion.li key={title} className="hiw-step" initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, ease: EASE, delay: stepDelay(i) }}>
              {i < STEPS.length - 1 && (
                <motion.span className="hiw-line" aria-hidden="true" initial={{ scaleX: 0 }}
                  animate={inView ? { scaleX: 1 } : {}} transition={{ duration: 0.6, ease: "easeInOut", delay: stepDelay(i) + 0.5 }} />
              )}
              <div className={`hiw-art hiw-art--${tone}`}>
                <Art active={inView} delay={stepDelay(i) + 0.4} />
              </div>
              <span className="hiw-num">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </motion.li>
          ))}
        </ol>
      </section>
    </MotionConfig>
  );
}