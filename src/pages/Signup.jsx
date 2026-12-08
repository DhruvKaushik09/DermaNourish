import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

import logo from '../assets/logo.png';
import '../styles/signup.css';

const HIGHLIGHTS = ['AI Skin Analysis', 'Personalized Routines', 'Track Progress', 'Skincare Education'];

/* Shared gradients for the decorative leaves */
function LeafDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="su-leaf-dark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5f9157" />
          <stop offset="1" stopColor="#3d6a3a" />
        </linearGradient>
        <linearGradient id="su-leaf-mid" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#86b578" />
          <stop offset="1" stopColor="#4f8447" />
        </linearGradient>
        <linearGradient id="su-leaf-light" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#7fa872" />
          <stop offset="1" stopColor="#cfe0c0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function Leaf({ tone, className = '' }) {
  return (
    <svg
      className={`su-leaf ${className}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M2 98C0 45 40 4 98 2c2 53-36 96-96 96Z" fill={`url(#su-leaf-${tone})`} />
      <path
        d="M6 94C35 62 62 32 93 7"
        fill="none"
        stroke="rgba(255,255,255,.4)"
        strokeWidth="1.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function OutlineLeaf({ className = '' }) {
  return (
    <svg className={`su-outline-leaf ${className}`} viewBox="0 0 160 110" aria-hidden="true">
      <path
        d="M8 96C-2 44 58 4 150 14c6 46-34 92-142 82Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M20 90C60 62 100 40 146 18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.1z" />
      <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

function PasswordField({ id, name, label, placeholder, value, onChange, show, onToggle, ...rest }) {
  return (
    <div className="su-field">
      <label htmlFor={id}>{label}</label>
      <div className="su-input">
        <LockKeyhole size={19} />
        <input
          id={id}
          name={name}
          type={show ? 'text' : 'password'}
          placeholder={placeholder}
          autoComplete="new-password"
          value={value}
          onChange={onChange}
          required
          {...rest}
        />
        <button
          type="button"
          className="su-eye"
          onClick={onToggle}
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff size={18} /> : <Eye size={18} />}
        </button>
      </div>
    </div>
  );
}

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (form.name.trim().length < 2) return setError('Please enter your full name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      return setError('Please enter a valid email address.');
    if (form.password.length < 8)
      return setError('Your password must contain at least 8 characters.');
    if (!/[A-Z]/.test(form.password) || !/[a-z]/.test(form.password) || !/[0-9]/.test(form.password))
      return setError('Use uppercase, lowercase, and numeric characters in your password.');
    if (form.password !== form.confirmPassword) return setError('Your passwords do not match.');

    // Connect this form to the registration API before creating accounts.
    setSuccess('Your details look good! Registration is not connected yet.');
  };

  const handleGoogle = () => {
    // Hook up Google OAuth here.
  };

  // Gentle mouse parallax on the decorative layers
  const handleMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;
    e.currentTarget.style.setProperty('--mx', x.toFixed(3));
    e.currentTarget.style.setProperty('--my', y.toFixed(3));
  };

  return (
    <main className="su-page" onMouseMove={handleMove}>
      <LeafDefs />

      {/* ---------- Left: story + scene ---------- */}
      <section className="su-left">
        {/* sunlight rays */}
        <div className="su-ray su-ray-1" />
        <div className="su-ray su-ray-2" />
        <div className="su-ray su-ray-3" />

        {/* arched mirror */}
        <div className="su-par su-par-b su-mirror-wrap" aria-hidden="true">
          <div className="su-mirror-glass" />
          <div className="su-mirror" />
        </div>

        <div className="su-left-content">
          <Link to="/" className="su-logo" aria-label="DermaNourish home">
            <img src={logo} alt="DermaNourish" />
          </Link>

          <h1 className="su-headline">
            <span className="su-line" style={{ '--i': 0 }}>Understand</span>
            <span className="su-line" style={{ '--i': 1 }}>Your Skin.</span>
            <span className="su-line su-accent" style={{ '--i': 2 }}>Nourish It Better.</span>
          </h1>

          <ul className="su-pills">
            {HIGHLIGHTS.map((h, i) => (
              <li key={h} style={{ '--i': i }}>
                <i />
                {h}
              </li>
            ))}
          </ul>
        </div>

        {/* shelf scene */}
        <div className="su-scene" aria-hidden="true">
          <div className="su-par su-par-a">
            <Leaf tone="light" className="su-leaf-back" />
            <Leaf tone="mid" className="su-leaf-back-2" />
            <Leaf tone="dark" className="su-leaf-big" />
            <Leaf tone="mid" className="su-leaf-side" />
            <Leaf tone="light" className="su-leaf-floor" />
          </div>

          <div className="su-counter" />

          <div className="su-par su-par-b su-products">
            <div className="su-holder">
              <div className="su-sticks">
                <i /><i /><i />
              </div>
              <div className="su-cup" />
            </div>

            <div className="su-dropper">
              <b />
              <em />
              <span />
            </div>

            <div className="su-bottle">
              <b />
              <i />
              <span />
            </div>

            <div className="su-jar">
              <b />
              <span />
            </div>

            <div className="su-tin">
              <b />
            </div>
          </div>

          <span className="su-sparkle su-sp-1" />
          <span className="su-sparkle su-sp-2" />
          <span className="su-sparkle su-sp-3" />
        </div>
      </section>

      {/* ---------- Right: form ---------- */}
      <section className="su-right">
        <OutlineLeaf className="su-ol-top" />
        <OutlineLeaf className="su-ol-bottom" />

        <div className="su-right-inner">
          <Link to="/" className="su-back">
            <ArrowLeft size={17} />
            Back to home
          </Link>

          <div className="su-card">
            <header className="su-card-head">
              <img className="su-card-logo" src={logo} alt="DermaNourish" />
              <span className="su-tag">YOUR SKINCARE JOURNEY</span>
              <h2>Create Your Account</h2>
              <p>Join DermaNourish and start glowing.</p>
            </header>

            <form onSubmit={handleSubmit} noValidate>
              <div className="su-field">
                <label htmlFor="su-name">Full Name</label>
                <div className="su-input">
                  <UserRound size={19} />
                  <input
                    id="su-name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="su-field">
                <label htmlFor="su-email">Email address</label>
                <div className="su-input">
                  <Mail size={19} />
                  <input
                    id="su-email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <PasswordField
                id="su-password"
                name="password"
                label="Password"
                placeholder="Create a password"
                value={form.password}
                onChange={handleChange}
                show={showPassword}
                onToggle={() => setShowPassword((v) => !v)}
                minLength={8}
              />

              <PasswordField
                id="su-confirm"
                name="confirmPassword"
                label="Confirm Password"
                placeholder="Confirm your password"
                value={form.confirmPassword}
                onChange={handleChange}
                show={showConfirm}
                onToggle={() => setShowConfirm((v) => !v)}
              />

              {error && (
                <div key={error} className="su-msg su-error" role="alert">
                  {error}
                </div>
              )}
              {success && (
                <div className="su-msg su-success" role="status">
                  {success}
                </div>
              )}

              <button type="submit" className="su-btn">
                <span>
                  SIGN UP
                  <ArrowRight size={18} />
                </span>
              </button>

              <div className="su-or"><span>OR</span></div>

              <button type="button" className="su-btn su-btn-google" onClick={handleGoogle}>
                <span>
                  <GoogleIcon />
                  CONTINUE WITH GOOGLE
                </span>
              </button>

              <p className="su-switch">
                Already have an account? <Link to="/login" className="su-link">Log in</Link>
              </p>

              <p className="su-terms">
                <ShieldCheck size={16} />
                <span>
                  By signing up, you agree to our <Link to="/terms" className="su-link">Terms</Link> and{' '}
                  <Link to="/privacy" className="su-link">Privacy Policy</Link>.
                </span>
              </p>
            </form>
          </div>

          <p className="su-foot">AI-powered insights for a more informed skincare routine.</p>
        </div>
      </section>
    </main>
  );
}