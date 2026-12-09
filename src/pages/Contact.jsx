
import '/src/styles/contact.css';
import { useEffect, useRef, useState } from "react";


/**
 * DermaNourish – Contact page
 * Styles live in ContactPage.css (imported above).
 * Pass `backgroundImage` (URL of your skincare product photo) to get the
 * full look from the mockup; without it, a soft peach gradient is used.
 * Pass `onSubmit(values)` (may be async) to send the message to your backend.
 */


/* ---------- icons (inline SVG, no dependencies) ---------- */
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };

const MailIcon = ({ size = 26 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6.5 8.5 7 8.5-7" />
  </svg>
);
const ClockIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
const ShieldIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m8.8 12 2.4 2.4 4.2-4.6" />
  </svg>
);
const UserIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M4.5 20c1-4 4-6 7.500-6s6.500 2 7.500 6" />
  </svg>
);
const ChatIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <path d="M20 11.500a8 8 0 1 1-3.200-6.400L20 4l-.9 3.600A8 8 0 0 1 20 11.500Z" transform="translate(0 1)" />
  </svg>
);
const CheckIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" {...stroke} aria-hidden="true">
    <path d="m5 12.500 4.500 4.500L19 7.500" />
  </svg>
);

const Logo = () => (
  <svg className="dn-logo" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
    <path d="M10 40c0-16 12-28 28-30-2 16-10 30-28 30Z" fill="#6f8a5c" />
    <path d="M12 46c6-2 12-8 14-16 6 2 8 10 2 16-4 4-12 4-16 0Z" fill="#f2655f" />
    <path d="M40 18c6 0 10 4 10 9 0 3-1 5-3 7l1 6-6 2v4h-6" fill="none" stroke="#0b3b36" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Leaf = ({ className }) => (
  <svg className={className} viewBox="0 0 120 200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
    <path d="M60 8c40 30 56 70 40 110-12 30-40 40-60 28-22-14-18-52 20-138Z" />
    <path d="M52 192c2-30 6-50 14-74" />
  </svg>
);

const NAV = [
  ["Home", "/"],
  ["How It Works", "/how-it-works"],
  ["Learn", "/learn"],
  ["Contact", "/contact"],
];

/* Transparent over the page gradient; turns into frosted glass once you scroll. */
function Navbar({ active = "Contact" }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`dn-nav ${scrolled ? "is-scrolled" : ""}`}>
      <a className="dn-nav-brand" href="/" aria-label="DermaNourish home">
        <Logo />
        <div>
          <div className="dn-brand-name">Derma<span>Nourish</span></div>
          <div className="dn-brand-tag">AI-POWERED PERSONALIZED SKINCARE</div>
        </div>
      </a>
      <nav className="dn-pill" aria-label="Main">
        {NAV.map(([label, href]) => (
          <a key={label} href={href} aria-current={label === active ? "page" : undefined}>{label}</a>
        ))}
      </nav>
      <div className="dn-nav-end">
        <a className="dn-login" href="/login">Login</a>
        <a className="dn-cta" href="/signup">Get Started <span aria-hidden="true">↗</span></a>
      </div>
    </header>
  );
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add("is-in"); io.disconnect(); }
    }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

const FAQS = [
  ["How long until I hear back?", "We usually reply within 24–48 hours."],
  ["Can’t sign in to your account?", "Tell us the email you registered with and what you see when you try to sign in. We’ll help you get back in."],
  ["Want to share feedback?", "Send it through the form above. Tell us what you expected and what you got, so we can improve your routine."],
];

function Faq() {
  const ref = useReveal();
  return (
    <section className="dn-faq dn-reveal" ref={ref} aria-labelledby="dn-faq-title">
      <h2 id="dn-faq-title">Quick answers</h2>
      {FAQS.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}

const POINTS = [
  { Icon: MailIcon, title: "Email Support", text: "Get help with your queries or issues via email." },
  { Icon: ClockIcon, title: "Quick Response", text: "We usually respond within 24–48 hours." },
  { Icon: ShieldIcon, title: "We’re Here for You", text: "For any technical issues, account problems, or general questions." },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your full name.";
  if (!email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email address, like name@example.com.";
  if (!message.trim()) errors.message = "Tell us what you need help with.";
  return errors;
}

export default function ContactPage({ backgroundImage, onSubmit, showNav = true }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const set = (key) => (e) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  async function handleSend() {
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    setStatus("sending");
    try {
      if (onSubmit) await onSubmit(values);
      else await new Promise((r) => setTimeout(r, 700)); // demo delay
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  function reset() {
    setValues({ name: "", email: "", message: "" });
    setErrors({});
    setStatus("idle");
  }

  const bg = backgroundImage
    ? { backgroundImage: `linear-gradient(90deg, rgba(253,244,236,.96) 0%, rgba(253,244,236,.6) 45%, rgba(253,244,236,0) 70%), url(${backgroundImage})` }
    : { backgroundImage: "linear-gradient(180deg, #fbf5e6 0%, #fde8da 14%, #fbd8c8 52%, #fdf1e6 88%, #fdf4ec 100%)" };

  return (
    <div className="dn-page" style={bg}>
      {showNav && <Navbar />}
      <main className="dn">
      {/* ---------- left ---------- */}
      <section>
        <p className="dn-eyebrow dn-rise" style={{ "--d": "0.1s" }}>CONTACT US</p>
        <h1 className="dn-title dn-rise" style={{ "--d": "0.2s" }}>
          We’re Here
          <em>to Help You</em>
        </h1>
        <p className="dn-lede dn-rise" style={{ "--d": "0.35s" }}>
          Have a question, feedback, or facing an issue? We’d love to hear from you. Send us a
          message and our team will get back to you soon.
        </p>

        <ul className="dn-points">
          {POINTS.map(({ Icon, title, text }, i) => (
            <li className="dn-point dn-rise" key={title} style={{ "--d": `${0.5 + i * 0.12}s` }}>
              <span className="dn-point-icon">
                <Icon />
              </span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- right: form ---------- */}
      <section className="dn-card dn-rise" style={{ "--d": "0.3s" }} aria-labelledby="dn-form-title">
        {status === "sent" ? (
          <div className="dn-success" role="status">
            <span className="dn-point-icon">
              <CheckIcon />
            </span>
            <h2 id="dn-form-title">Message sent</h2>
            <p>Thanks, {values.name.split(" ")[0]}. We’ll reply to {values.email} within 24–48 hours.</p>
            <button type="button" className="dn-link" onClick={reset}>
              Send another message
            </button>
          </div>
        ) : (
          <>
            <h2 id="dn-form-title">Send Us a Message</h2>
            <p className="dn-card-sub">Fill in the details below and we’ll get back to you soon.</p>

            <div className="dn-field">
              <label className="dn-label" htmlFor="dn-name">Full Name</label>
              <div className={`dn-control ${errors.name ? "is-invalid" : ""}`}>
                <UserIcon />
                <input
                  id="dn-name"
                  className="dn-input"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={values.name}
                  onChange={set("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "dn-name-err" : undefined}
                />
              </div>
              {errors.name && <p id="dn-name-err" className="dn-error">{errors.name}</p>}
            </div>

            <div className="dn-field">
              <label className="dn-label" htmlFor="dn-email">Email Address</label>
              <div className={`dn-control ${errors.email ? "is-invalid" : ""}`}>
                <MailIcon size={24} />
                <input
                  id="dn-email"
                  className="dn-input"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={values.email}
                  onChange={set("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "dn-email-err" : undefined}
                />
              </div>
              {errors.email && <p id="dn-email-err" className="dn-error">{errors.email}</p>}
            </div>

            <div className="dn-field">
              <label className="dn-label" htmlFor="dn-message">Message</label>
              <div className={`dn-control is-area ${errors.message ? "is-invalid" : ""}`}>
                <ChatIcon />
                <textarea
                  id="dn-message"
                  className="dn-textarea"
                  placeholder="Tell us your query or issue..."
                  value={values.message}
                  onChange={set("message")}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "dn-message-err" : undefined}
                />
              </div>
              {errors.message && <p id="dn-message-err" className="dn-error">{errors.message}</p>}
            </div>

            {status === "failed" && (
              <p className="dn-error" role="alert">
                We couldn’t send your message. Check your connection and try again.
              </p>
            )}

            <button type="button" className="dn-submit" onClick={handleSend} disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
          </>
        )}
      </section>
    </main>

      <Faq />
      <Leaf className="dn-leaf dn-leaf--a" />
      <Leaf className="dn-leaf dn-leaf--b" />
    </div>
  );
}