import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Mail, Leaf } from 'lucide-react';
// Light version of the logo (cream "Derma" text) so it reads on the dark footer.
// Save logo-light.png as src/assets/dermanourish-logo-light.png
import logoLight from '../assets/logo-light.png';
import './Footer.css';

/* ------------------------------------------------------------------ */
/* Content                                                             */
/* ------------------------------------------------------------------ */

const productLinks = [
  { label: 'Analyze My Skin', href: '/analysis' },
  { label: 'Analysis History', href: '/profile' },
  { label: 'My Routine', href: '/profile' },
  { label: 'Learn', href: '/#learn' },
];

const companyLinks = [
  { label: 'About Us', href: '/#about' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Skin Education', href: '/#learn' },
  { label: 'Contact', href: '/contact' },
];

const supportLinks = [
  { label: 'Help & Support', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'Feedback', href: '/feedback' },
];

const HEADING = 'DermaNourish';

/* ------------------------------------------------------------------ */
/* ASCII hands config                                                  */
/* ------------------------------------------------------------------ */

// Put your two images in /public/footer/ (see notes). Dark subject on a
// light/white background works best: dark pixels become dense characters.
const LEFT_IMAGE = '/footer/ascii-left.jpg';
const RIGHT_IMAGE = '/footer/ascii-right.jpg';

const ASCII_CHARS = '........:::=+xX#0369'; // light -> dense
const CELL_SIZE = 20;
const FONT_SIZE = 18;
const CHAR_COLOR = '#7a3a1c';
const HOVER_COLOR = '#ff7a4d';
const HOVER_CHAR_COLOR = '#140f0c';

const HIGHLIGHT_LIFETIME = 300; // ms a hovered cell stays lit
const CLUSTER_SIZE = 10;
const HOVER_RADIUS = 8; // in cells
const PARALLAX_EASE = 0.05;

/* ------------------------------------------------------------------ */
/* ASCII helpers                                                       */
/* ------------------------------------------------------------------ */

function buildHandCells(image, columns) {
  const aspect = image.naturalWidth / image.naturalHeight || 1;
  const rows = Math.max(1, Math.round(columns / aspect));

  const sampler = document.createElement('canvas');
  sampler.width = columns;
  sampler.height = rows;
  const sampleCtx = sampler.getContext('2d', { willReadFrequently: true });
  const cells = new Map();
  if (!sampleCtx) return { rows, cells };

  sampleCtx.drawImage(image, 0, 0, columns, rows);
  const pixels = sampleCtx.getImageData(0, 0, columns, rows).data;
  const backgroundIndex = ASCII_CHARS.lastIndexOf('.');

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < columns; col++) {
      const o = (row * columns + col) * 4;
      const brightness =
        (pixels[o] * 0.299 + pixels[o + 1] * 0.587 + pixels[o + 2] * 0.114) / 255;
      const index = Math.min(
        ASCII_CHARS.length - 1,
        Math.floor((1 - brightness) * ASCII_CHARS.length)
      );
      if (index <= backgroundIndex) continue;

      cells.set(`${col},${row}`, {
        col,
        row,
        char: ASCII_CHARS[index],
        highlightEndTime: 0,
      });
    }
  }
  return { rows, cells };
}

function highlightCluster(cells, startCell) {
  const now = Date.now();
  startCell.highlightEndTime = now + HIGHLIGHT_LIFETIME;

  const steps = Math.floor(Math.random() * CLUSTER_SIZE) + 1;
  const lit = [startCell];
  let current = startCell;

  for (let step = 0; step < steps; step++) {
    const neighbours = [];
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        if (dx === 0 && dy === 0) continue;
        const n = cells.get(`${current.col + dx},${current.row + dy}`);
        if (n && !lit.includes(n)) neighbours.push(n);
      }
    }
    if (!neighbours.length) break;
    const next = neighbours[Math.floor(Math.random() * neighbours.length)];
    next.highlightEndTime = now + HIGHLIGHT_LIFETIME + step * 10;
    lit.push(next);
    current = next;
  }
}

/* ------------------------------------------------------------------ */
/* Link helper                                                         */
/* ------------------------------------------------------------------ */

function FooterLink({ href, children }) {
  if (href.includes('/#')) {
    return (
      <li>
        <a href={href}>{children}</a>
      </li>
    );
  }
  return (
    <li>
      <Link to={href}>{children}</Link>
    </li>
  );
}

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const darkRef = useRef(null);
  const leftWrapRef = useRef(null);
  const rightWrapRef = useRef(null);
  const leftCanvasRef = useRef(null);
  const rightCanvasRef = useRef(null);
  const glowRef = useRef(null);

  function handleSubscribe(event) {
    event.preventDefault();
    if (!email.trim()) {
      setMessage('Please enter your email address.');
      return;
    }
    setMessage('Thanks for your interest! Newsletter signup will be available soon.');
    setEmail('');
  }

  useEffect(() => {
    const root = darkRef.current;
    const leftWrap = leftWrapRef.current;
    const rightWrap = rightWrapRef.current;
    if (!root || !leftWrap || !rightWrap) return undefined;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.matchMedia('(max-width: 650px)').matches;
    const columns = isMobile ? 46 : 80;
    const parallaxStrength = reduceMotion || isMobile ? 0 : 20;

    const hands = [];
    const wrappers = [leftWrap, rightWrap];
    const chars = gsap.utils.toArray(root.querySelectorAll('[data-footer-char]'));

    let visible = false;
    let rafId = 0;
    let cancelled = false;

    /* ---- build ASCII hands ---- */
    const setupHand = (image, canvas, dir) => {
      if (cancelled) return;
      const { rows, cells } = buildHandCells(image, columns);
      if (cells.size === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = columns * CELL_SIZE * dpr;
      canvas.height = rows * CELL_SIZE * dpr;

      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.font = `${FONT_SIZE}px monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'alphabetic';

      const m = ctx.measureText('X');
      const glyphH = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
      const baselineOffset = CELL_SIZE / 2 + glyphH / 2 - m.actualBoundingBoxDescent;

      const hand = {
        canvas,
        ctx,
        cells,
        cellList: [...cells.values()],
        rows,
        columns,
        baselineOffset,
        dir,
      };
      hands.push(hand);
      renderHand(hand, Date.now()); // paint once so it's there when revealed
    };

    const loadHand = (src, canvas, dir) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => setupHand(image, canvas, dir);
      image.onerror = () => {}; // missing image: footer still works without it
      image.src = src;
    };

    loadHand(LEFT_IMAGE, leftCanvasRef.current, 1);
    loadHand(RIGHT_IMAGE, rightCanvasRef.current, -1);

    function renderHand(hand, now) {
      const { ctx, cellList, baselineOffset, columns: cols, rows, dir } = hand;
      ctx.clearRect(0, 0, cols * CELL_SIZE, rows * CELL_SIZE);

      // Ambient scanner: a thin band of light sweeps across the art
      let scanCol = -999;
      if (!reduceMotion) {
        const sweep = ((now / 38) % (cols + 40)) - 20;
        scanCol = dir === 1 ? sweep : cols - sweep;
      }

      for (const cell of cellList) {
        if (Math.abs(cell.col - scanCol) < 1.3 && Math.random() < 0.6) {
          cell.highlightEndTime = Math.max(cell.highlightEndTime, now + 150);
        }
        const x = cell.col * CELL_SIZE;
        const y = cell.row * CELL_SIZE;
        const lit = cell.highlightEndTime > now;
        if (lit) {
          ctx.fillStyle = HOVER_COLOR;
          ctx.fillRect(x, y, CELL_SIZE, CELL_SIZE);
        }
        ctx.fillStyle = lit ? HOVER_CHAR_COLOR : CHAR_COLOR;
        ctx.fillText(cell.char, x + CELL_SIZE / 2, y + baselineOffset);
      }
    }

    /* ---- pointer: hover clusters + parallax target ---- */
    const pointer = { x: 0, y: 0 };
    const drift = { x: 0, y: 0 };
    const curtain = { offset: reduceMotion ? 0 : 125 };

    const hoverHand = (hand, clientX, clientY) => {
      const rect = hand.canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const mouseCol = ((clientX - rect.left) / rect.width) * hand.columns;
      const mouseRow = ((clientY - rect.top) / rect.height) * hand.rows;

      // Only look at cells inside the hover radius (cheap grid lookup).
      const r = Math.ceil(HOVER_RADIUS);
      const c0 = Math.round(mouseCol);
      const r0 = Math.round(mouseRow);
      let closest = null;
      let best = Infinity;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const cell = hand.cells.get(`${c0 + dx},${r0 + dy}`);
          if (!cell) continue;
          const d = Math.hypot(mouseCol - cell.col, mouseRow - cell.row);
          if (d < best) {
            best = d;
            closest = cell;
          }
        }
      }
      if (closest && best <= HOVER_RADIUS) highlightCluster(hand.cells, closest);
    };

    // Soft light that follows the cursor behind the content
    const glow = glowRef.current;
    let glowX = null;
    let glowY = null;
    if (glow && !reduceMotion) {
      const r0 = root.getBoundingClientRect();
      gsap.set(glow, { x: r0.width / 2, y: r0.height * 0.55, autoAlpha: 0 });
      glowX = gsap.quickTo(glow, 'x', { duration: 0.9, ease: 'power3' });
      glowY = gsap.quickTo(glow, 'y', { duration: 0.9, ease: 'power3' });
    }

    const onMouseMove = (event) => {
      if (!visible) return;
      const rect = root.getBoundingClientRect();
      if (glowX) {
        glowX(event.clientX - rect.left);
        glowY(event.clientY - rect.top);
      }
      const w = rect.width || 1;
      const h = rect.height || 1;
      pointer.x = ((event.clientX - rect.left) / w - 0.5) * parallaxStrength * 2;
      pointer.y = ((event.clientY - rect.top) / h - 0.5) * parallaxStrength * 2;
      for (const hand of hands) hoverHand(hand, event.clientX, event.clientY);
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    /* ---- render loop (only runs while the footer is on screen) ---- */
    const frame = () => {
      const now = Date.now();
      for (const hand of hands) {
        // random twinkles so the art never feels static
        if (!reduceMotion && Math.random() < 0.3) {
          const c = hand.cellList[Math.floor(Math.random() * hand.cellList.length)];
          highlightCluster(hand.cells, c);
        }
        renderHand(hand, now);
      }

      drift.x += (pointer.x - drift.x) * PARALLAX_EASE;
      drift.y += (pointer.y - drift.y) * PARALLAX_EASE;
      const scale = 1 + (parallaxStrength * 2) / 200;

      wrappers.forEach((wrapper, i) => {
        const dir = i === 0 ? 1 : -1;
        const revealX = i === 0 ? -curtain.offset : curtain.offset;
        const x = drift.x * dir || 0;
        const float = reduceMotion ? 0 : Math.sin(now / 1100 + i * 1.7) * 7;
        const y = (-drift.y || 0) + float;
        wrapper.style.transform = `translateX(${revealX}%) translate(${x}px, ${y}px) scale(${scale})`;
      });

      rafId = requestAnimationFrame(frame);
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(frame);
    };
    const stopLoop = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
    };

    /* ---- reveal ---- */
    const ui = gsap.utils.toArray(
      root.querySelectorAll(
        '.footer-brand-column, .footer-link-group, .footer-newsletter, .footer-signature-kicker, .footer-signature-tagline, .footer-legal'
      )
    );

    // Looping brightness wave that travels across the wordmark letters
    let wave = null;
    if (!reduceMotion) {
      gsap.set(chars, { filter: 'brightness(1)' });
      wave = gsap.to(chars, {
        filter: 'brightness(1.75)',
        duration: 0.9,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: { each: 0.14 },
        paused: true,
      });
    }

    const animateIn = () => {
      gsap.to(ui, {
        autoAlpha: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.07,
        overwrite: 'auto',
      });
      if (glow) gsap.to(glow, { autoAlpha: 1, duration: 1.2, overwrite: 'auto' });
      if (wave) gsap.delayedCall(1.3, () => visible && wave.play());
      gsap.to(curtain, { offset: 0, duration: 1, ease: 'power3.out', overwrite: true });
      gsap.to(chars, {
        yPercent: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: { each: 0.04, from: 'center' },
        overwrite: 'auto',
      });
    };

    const animateOut = () => {
      if (wave) wave.pause();
      gsap.to(ui, { autoAlpha: 0, y: 28, duration: 0.4, ease: 'power2.in', overwrite: 'auto' });
      if (glow) gsap.to(glow, { autoAlpha: 0, duration: 0.4, overwrite: 'auto' });
      gsap.to(curtain, { offset: 125, duration: 0.4, ease: 'power2.in', overwrite: true });
      gsap.to(chars, {
        yPercent: 125,
        duration: 0.4,
        ease: 'power2.in',
        stagger: { each: 0.01, from: 'center' },
        overwrite: 'auto',
      });
    };

    if (reduceMotion) {
      gsap.set(chars, { yPercent: 0 });
      curtain.offset = 0;
    } else {
      gsap.set(chars, { yPercent: 125 });
      gsap.set(ui, { autoAlpha: 0, y: 28 });
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !visible) {
            visible = true;
            startLoop();
            if (!reduceMotion) animateIn();
          } else if (!entry.isIntersecting && visible) {
            visible = false;
            if (!reduceMotion) animateOut();
            // let the exit animation finish, then stop painting
            setTimeout(() => {
              if (!visible) stopLoop();
            }, 700);
          }
        }
      },
      { threshold: 0.35 }
    );
    observer.observe(root);

    return () => {
      cancelled = true;
      observer.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      stopLoop();
      gsap.killTweensOf([curtain, glow, ...chars, ...ui].filter(Boolean));
      if (wave) wave.kill();
    };
  }, []);

  return (
    <footer className="derma-footer">
      {/* ---------- CTA ---------- */}
      <section className="footer-cta-section">
        <div className="footer-leaf footer-leaf-left" aria-hidden="true">
          <Leaf size={100} strokeWidth={0.8} />
        </div>

        {/* <div className="footer-cta-content">
          <span className="footer-kicker">YOUR SKINCARE JOURNEY</span>
          <h2>Ready to Start Your Skin Journey?</h2>
          <p>Join us on the journey to healthier, happier-looking skin.</p>

          <Link to="/signup" className="footer-main-button">
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div> */}

        <div className="footer-leaf footer-leaf-right" aria-hidden="true">
          <Leaf size={100} strokeWidth={0.8} />
        </div>
      </section>

      {/* ---------- Dark footer ---------- */}
      <div className="footer-dark" ref={darkRef}>
        <div className="footer-glow" ref={glowRef} aria-hidden="true" />

        {/* ASCII hands (decorative) */}
        <div className="footer-ascii" aria-hidden="true">
          <div
            ref={leftWrapRef}
            className="footer-ascii-hand"
            style={{ transform: 'translateX(-125%)' }}
          >
            <canvas ref={leftCanvasRef} className="footer-ascii-canvas" />
          </div>
          <div
            ref={rightWrapRef}
            className="footer-ascii-hand"
            style={{ transform: 'translateX(125%)' }}
          >
            <canvas ref={rightCanvasRef} className="footer-ascii-canvas" />
          </div>
        </div>

        <div className="footer-dark-inner container">
          <div className="footer-columns">
            <div className="footer-brand-column">
              <Link to="/" className="footer-brand" aria-label="DermaNourish home">
                <img
                  src={logoLight}
                  alt="DermaNourish — AI-powered personalized skincare"
                  className="footer-brand-logo"
                />
              </Link>

              <p className="footer-brand-description">
                Personalized skincare powered by AI. Understand your skin,
                build better routines, and take the next step with confidence.
              </p>

              <div className="footer-socials" aria-label="Social media">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
                  <span className="social-letter">ig</span>
                </a>
                <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube">
                  <span className="social-letter">▶</span>
                </a>
                <a href="https://www.tiktok.com/" target="_blank" rel="noreferrer" aria-label="TikTok">
                  <span className="social-letter">♪</span>
                </a>
                <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <span className="social-letter">in</span>
                </a>
              </div>
            </div>

            <div className="footer-link-group">
              <h3>Product</h3>
              <ul>
                {productLinks.map((item) => (
                  <FooterLink key={item.label} href={item.href}>{item.label}</FooterLink>
                ))}
              </ul>
            </div>

            <div className="footer-link-group">
              <h3>Company</h3>
              <ul>
                {companyLinks.map((item) => (
                  <FooterLink key={item.label} href={item.href}>{item.label}</FooterLink>
                ))}
              </ul>
            </div>

            <div className="footer-link-group">
              <h3>Support</h3>
              <ul>
                {supportLinks.map((item) => (
                  <FooterLink key={item.label} href={item.href}>{item.label}</FooterLink>
                ))}
              </ul>
            </div>

            <div className="footer-newsletter">
              <h3>Stay Updated</h3>
              <p>Get skincare tips, product insights, and updates from DermaNourish.</p>

              <form onSubmit={handleSubscribe}>
                <label className="footer-email-field">
                  <Mail size={19} />
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    aria-label="Email address"
                    autoComplete="email"
                    required
                  />
                </label>

                <button type="submit" className="footer-subscribe-button">
                  Subscribe
                  <ArrowRight size={17} />
                </button>

                {message && (
                  <p className="footer-form-message" role="status">{message}</p>
                )}
              </form>
            </div>
          </div>

          {/* ---------- Signature wordmark (revealed char by char) ---------- */}
          <div className="footer-signature">
            <p className="footer-signature-kicker">
              HEALTHIER SKIN
              <span>HAPPIER YOU</span>
            </p>

            <h2 className="footer-wordmark" aria-label={HEADING}>
              {Array.from(HEADING).map((ch, i) => (
                <span
                  key={i}
                  data-footer-char
                  aria-hidden="true"
                  className={`footer-wordmark-char${i >= 5 ? ' is-accent' : ''}`}
                >
                  {ch}
                </span>
              ))}
            </h2>

            <p className="footer-signature-tagline">AI-POWERED PERSONALIZED SKINCARE</p>
          </div>

          <div className="footer-legal">
            <p>© {new Date().getFullYear()} DermaNourish. All rights reserved.</p>

            <p className="footer-legal-motto">
              <span />
              SKINCARE FOR A BRIGHTER TOMORROW
            </p>

            <Link to="/privacy-policy" aria-label="Privacy policy">
              Privacy
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}