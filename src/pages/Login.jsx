import { useId, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Leaf,
  Mail,
  LockKeyhole,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import '../styles/login.css';
import logo from '../assets/logo.png';

const LOGO_SRC = logo;

/* ------------------------------------------------------------------ */
/* Animated illustration for the left side                             */
/* (swap for a real photo: set USE_PHOTO to true and add the file)     */
/* ------------------------------------------------------------------ */

const USE_PHOTO = false;
const HERO_PHOTO = '/images/login/login-hero.jpg';

function LeafShape({ x, y, r = 0, s = 1, fill = '#5b8a4f', delay = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <g className="auth-sway" style={{ animationDelay: `${delay}s` }}>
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

function Sparkle({ x, y, s = 1, delay = 0 }) {
  return (
    <path
      className="auth-twinkle"
      style={{ animationDelay: `${delay}s` }}
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 -9 C1 -3 3 -1 9 0 C3 1 1 3 0 9 C-1 3 -3 1 -9 0 C-3 -1 -1 -3 0 -9Z"
      fill="#fffaf0"
    />
  );
}

function HeroScene() {
  const id = useId().replace(/:/g, '');
  const g = (name) => `${name}-${id}`;

  return (
    <svg
      className="auth-scene"
      viewBox="0 0 600 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={g('bg')} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbe6d6" />
          <stop offset="1" stopColor="#efc0a6" />
        </linearGradient>
        <linearGradient id={g('stone')} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7e6d6" />
          <stop offset="1" stopColor="#dcbfa8" />
        </linearGradient>
        <linearGradient id={g('glass')} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#efe4d8" />
          <stop offset="0.4" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e8dccf" />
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
        <radialGradient id={g('glow')} cx="0.3" cy="0.2" r="0.8">
          <stop offset="0" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="600" height="800" fill={`url(#${g('bg')})`} />
      <circle className="auth-glow" cx="170" cy="180" r="330" fill={`url(#${g('glow')})`} />

      {/* window light drifting across the wall */}
      <g className="auth-light">
        <polygon points="40,0 150,0 300,520 190,520" fill="#fff" opacity="0.28" />
        <polygon points="190,0 270,0 420,520 340,520" fill="#fff" opacity="0.2" />
        <polygon points="320,0 380,0 520,520 460,520" fill="#fff" opacity="0.16" />
      </g>

      {/* arched mirror */}
      <path
        d="M400 700 V150 Q400 60 470 60 Q540 60 540 150 V700"
        fill="rgba(255,255,255,0.18)"
        stroke="#c89b5a"
        strokeWidth="6"
      />

      {/* background plants */}
      <LeafShape x={470} y={560} r={-95} s={1.5} fill="#4f7a48" delay={0.2} />
      <LeafShape x={520} y={580} r={-130} s={1.3} fill="#6c9a5e" delay={1.1} />
      <LeafShape x={420} y={570} r={-60} s={1.2} fill="#3f6b3a" delay={1.8} />

      {/* counter */}
      <path
        d="M120 640 L600 600 L600 800 L120 800Z"
        fill={`url(#${g('stone')})`}
      />
      <ellipse cx="385" cy="636" rx="200" ry="30" fill="#efd9c6" />
      <ellipse cx="385" cy="632" rx="188" ry="24" fill="#f6e6d6" />

      {/* brush cup */}
      <rect x="190" y="568" width="70" height="66" rx="10" fill="#f0dccb" />
      <g className="auth-bob" style={{ animationDelay: '0.4s' }}>
        <rect x="204" y="520" width="9" height="56" rx="4" fill="#d9b48b" transform="rotate(-8 208 548)" />
        <rect x="224" y="516" width="9" height="60" rx="4" fill="#e7c9a4" />
        <rect x="244" y="522" width="9" height="54" rx="4" fill="#d9b48b" transform="rotate(8 248 548)" />
      </g>

      {/* products (gently floating) */}
      <g className="auth-bob" style={{ animationDelay: '0s' }}>
        <rect x="420" y="480" width="62" height="150" rx="10" fill={`url(#${g('glass')})`} />
        <rect x="420" y="476" width="62" height="10" rx="3" fill="#e2d6c8" />
        <rect x="436" y="530" width="30" height="3" rx="1.5" fill="#d7c4b2" />
      </g>

      <g className="auth-bob" style={{ animationDelay: '0.8s' }}>
        <rect x="330" y="440" width="66" height="190" rx="18" fill={`url(#${g('glass')})`} />
        <rect x="352" y="410" width="22" height="34" rx="3" fill="#6d7a4b" />
        <rect x="340" y="392" width="48" height="22" rx="6" fill="#5f6b3f" />
        <rect x="346" y="500" width="34" height="3" rx="1.5" fill="#d9c8b7" />
        <rect x="336" y="450" width="6" height="150" rx="3" fill="#fff" opacity="0.6" />
      </g>

      <g className="auth-bob" style={{ animationDelay: '1.4s' }}>
        <rect x="288" y="548" width="48" height="82" rx="10" fill={`url(#${g('amber')})`} />
        <rect x="302" y="532" width="20" height="18" rx="3" fill="#c79a4e" />
        <rect x="306" y="498" width="12" height="38" rx="6" fill="#f3ece2" />
        <rect x="294" y="560" width="5" height="60" rx="2.5" fill="#fff" opacity="0.28" />
      </g>

      <g className="auth-bob" style={{ animationDelay: '0.5s' }}>
        <rect x="448" y="596" width="112" height="36" rx="9" fill="#f6ede2" />
        <rect x="444" y="570" width="120" height="30" rx="8" fill={`url(#${g('copper')})`} />
        <rect x="454" y="575" width="100" height="5" rx="2.5" fill="#fff" opacity="0.4" />
      </g>

      {/* knitted towel hint */}
      <path
        d="M470 800 C480 720 540 690 600 690 L600 800Z"
        fill="#ead5c6"
        opacity="0.9"
      />

      {/* foreground plants (left) */}
      <LeafShape x={-10} y={480} r={-40} s={1.5} fill="#4f7a48" delay={0} />
      <LeafShape x={-10} y={610} r={-10} s={1.3} fill="#6c9a5e" delay={1.2} />
      <LeafShape x={-10} y={740} r={20} s={1.4} fill="#3f6b3a" delay={0.7} />

      <Sparkle x={120} y={330} s={1.1} delay={0.2} />
      <Sparkle x={330} y={300} s={0.8} delay={1.2} />
      <Sparkle x={520} y={380} s={0.9} delay={2} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState('password'); // 'password' | 'otp'
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false); // code box appears only after this
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const awaitingOtpRequest = mode === 'otp' && !otpSent;

  function switchMode(next) {
    setMode(next);
    setError('');
    setOtp('');
    setOtpSent(false);
  }

  function handleEmailChange(event) {
    setEmail(event.target.value);
    // A different email needs a fresh code
    if (otpSent) {
      setOtpSent(false);
      setOtp('');
    }
  }

  async function sendCode() {
    setError('');

    if (!email.trim()) {
      setError('Enter your email address first so we can send you a code.');
      return;
    }

    setLoading(true);

    try {
      // BACKEND TODO: request a one-time code for `email` here, e.g.
      // await fetch('/api/auth/send-otp', { method: 'POST', ... });
      //
      // Nothing is sent yet. For now this only shows the code box so the
      // layout can be reviewed. Move setOtpSent(true) below your API call
      // (after it succeeds) once the backend exists.
      setOtpSent(true);
    } catch {
      setError('Could not send the code. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    // Step 1 of the OTP flow: the button sends the code
    if (awaitingOtpRequest) {
      await sendCode();
      return;
    }

    if (mode === 'password' && (!email.trim() || !password)) {
      setError('Please enter your email address and password.');
      return;
    }

    if (mode === 'otp' && (!email.trim() || !otp.trim())) {
      setError('Please enter your email address and the code we sent you.');
      return;
    }

    setLoading(true);

    try {
      // Temporary until the MERN login API is connected.
      // Replace this block with your backend API request.
      await new Promise((resolve) => setTimeout(resolve, 300));

      setError(
        'Login API is not connected yet. Your account will not be authenticated until the backend is integrated.'
      );
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      {/* ---------- Left: brand + illustration ---------- */}
      <aside className="auth-hero" aria-label="DermaNourish">
        <div
          className="auth-hero-media"
          style={USE_PHOTO ? { backgroundImage: `url(${HERO_PHOTO})` } : undefined}
        >
          {!USE_PHOTO && <HeroScene />}
        </div>

        <div className="auth-hero-copy">
          <img
            src={LOGO_SRC}
            alt="DermaNourish - AI-powered personalized skincare"
            className="auth-logo auth-logo-hero auth-rise"
            style={{ '--i': 0 }}
          />

          <h2 className="auth-hero-title">
            <span className="auth-rise" style={{ '--i': 1 }}>Understand</span>
            <span className="auth-rise" style={{ '--i': 2 }}>Your Skin.</span>
            <span className="auth-rise auth-hero-accent" style={{ '--i': 3 }}>
              Nourish It Better.
            </span>
          </h2>
        </div>
      </aside>

      {/* ---------- Right: form ---------- */}
      <div className="auth-panel">
        <Leaf className="auth-deco auth-deco-a" size={150} strokeWidth={0.7} aria-hidden="true" />
        <Leaf className="auth-deco auth-deco-b" size={110} strokeWidth={0.7} aria-hidden="true" />

        <div className="auth-container">
          <Link to="/" className="auth-back-link auth-rise" style={{ '--i': 0 }}>
            <ArrowLeft size={16} />
            Back to home
          </Link>

          <section className="auth-card auth-card-in">
            <img
              src={LOGO_SRC}
              alt="DermaNourish - AI-powered personalized skincare"
              className="auth-logo auth-logo-card auth-rise"
              style={{ '--i': 1 }}
            />

            <div className="auth-heading">
              <span className="auth-heading-label auth-rise" style={{ '--i': 2 }}>
                YOUR SKINCARE JOURNEY
              </span>

              <h1 className="auth-rise" style={{ '--i': 3 }}>Welcome Back</h1>

              <p className="auth-rise" style={{ '--i': 4 }}>
                Sign in to revisit your skincare journey and saved analyses.
              </p>
            </div>

            {/* Login method tabs */}
            <div
              className="auth-tabs auth-rise"
              style={{ '--i': 5 }}
              role="tablist"
              aria-label="Login method"
              data-mode={mode}
            >
              <span className="auth-tab-pill" aria-hidden="true" />
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'password'}
                className={mode === 'password' ? 'is-active' : ''}
                onClick={() => switchMode('password')}
              >
                Login with Password
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'otp'}
                className={mode === 'otp' ? 'is-active' : ''}
                onClick={() => switchMode('otp')}
              >
                Login with OTP
              </button>
            </div>

            <form className="auth-form" onSubmit={handleSubmit}>
              <div className="auth-field auth-rise" style={{ '--i': 6 }}>
                <label htmlFor="login-email">Email address</label>

                <div className="auth-input-wrap">
                  <Mail size={18} aria-hidden="true" />

                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={handleEmailChange}
                    required
                  />
                </div>
              </div>

              {mode === 'password' ? (
                <div className="auth-field auth-swap" key="password">
                  <div className="auth-label-row">
                    <label htmlFor="login-password">Password</label>

                    <Link to="/forgot-password" className="auth-text-link">
                      Forgot password?
                    </Link>
                  </div>

                  <div className="auth-input-wrap">
                    <LockKeyhole size={18} aria-hidden="true" />

                    <input
                      id="login-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Enter your password"
                      value={password}
                      onChange={(event) => setPassword(event.target.value)}
                      required
                    />

                    <button
                      type="button"
                      className="auth-password-toggle"
                      onClick={() => setShowPassword((visible) => !visible)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>
              ) : otpSent ? (
                <div className="auth-field auth-swap" key="otp">
                  <div className="auth-label-row">
                    <label htmlFor="login-otp">One-time code</label>

                    <button
                      type="button"
                      className="auth-text-link auth-link-button"
                      onClick={sendCode}
                      disabled={loading}
                    >
                      Resend code
                    </button>
                  </div>

                  <div className="auth-input-wrap">
                    <KeyRound size={18} aria-hidden="true" />

                    <input
                      id="login-otp"
                      name="otp"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      autoFocus
                      placeholder="6-digit code"
                      value={otp}
                      onChange={(event) => setOtp(event.target.value.replace(/\D/g, ''))}
                      required
                    />
                  </div>
                </div>
              ) : null}

              {error && (
                <p className="auth-error" role="alert">
                  {error}
                </p>
              )}

              <button
                className="auth-submit auth-rise"
                style={{ '--i': 7 }}
                type="submit"
                disabled={loading}
              >
                <span>{loading ? 'Please wait...' : awaitingOtpRequest ? 'Send OTP' : 'Log In'}</span>
                {!loading && <ArrowRight size={18} />}
              </button>
            </form>

            <div className="auth-divider auth-rise" style={{ '--i': 8 }}>
              <span />
              <p>OR</p>
              <span />
            </div>

            <button
              type="button"
              className="auth-google-button auth-rise"
              style={{ '--i': 9 }}
              onClick={() =>
                setError('Google sign-in will be enabled when OAuth is connected.')
              }
            >
              <svg width="19" height="19" viewBox="0 0 48 48" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"
                />
                <path
                  fill="#4285F4"
                  d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 38.01 46.98 31.8 46.98 24.55Z"
                />
                <path
                  fill="#FBBC05"
                  d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.52 2.56 10.78l7.97-6.19Z"
                />
                <path
                  fill="#34A853"
                  d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.73-6c-2.14 1.45-4.89 2.3-8.17 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"
                />
              </svg>
              Continue with Google
            </button>

            <p className="auth-signup-prompt auth-rise" style={{ '--i': 10 }}>
              New to DermaNourish?{' '}
              <Link to="/signup" className="auth-text-link">
                Create an account
              </Link>
            </p>

            <div className="auth-security-note auth-rise" style={{ '--i': 11 }}>
              <ShieldCheck size={16} />
              <span>Your skincare journey deserves thoughtful care.</span>
            </div>
          </section>

          <p className="auth-bottom-note auth-rise" style={{ '--i': 12 }}>
            AI-powered insights for a more informed skincare routine.
          </p>
        </div>
      </div>
    </main>
  );
}