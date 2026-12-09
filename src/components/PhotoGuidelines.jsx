const GUIDELINES = [
  {
    label: "Natural lighting",
    icon: (
      <>
        <circle cx="24" cy="24" r="8" />
        <path d="M24 6v5m0 26v5M6 24h5m26 0h5M11 11l4 4m18 18 4 4m0-26-4 4M15 33l-4 4" />
      </>
    ),
  },
  {
    label: "Face forward",
    icon: (
      <>
        <path d="M7 16V8h8m18 0h8v8m0 16v8h-8m-18 0H7v-8" />
        <ellipse cx="24" cy="24" rx="9" ry="10" />
        <path d="M20 23h.1m7.9 0h.1M21 28q3 3 6 0" />
      </>
    ),
  },
  {
    label: "No heavy filters",
    icon: <path d="m8 40 22-22m-2-6 8 8m-2-14v6m-3-3h6M10 14v5m-2.5-2.5h5M38 30v5m-2.5-2.5h5" />,
  },
  {
    label: "Clear face",
    icon: (
      <>
        <circle cx="22" cy="26" r="14" />
        <path d="M16 24h.1m11.9 0h.1M16 30q6 6 12 0m8-24 1.5 3.5L41 11l-3.5 1.5L36 16l-1.5-3.5L31 11l3.5-1.5Z" />
      </>
    ),
  },
];

export default function PhotoGuidelines() {
  return (
    <section className="an-card" aria-labelledby="an-g-title">
      <h2 id="an-g-title">Photo guidelines</h2>
      <ul className="an-guides">
        {GUIDELINES.map(({ label, icon }) => (
          <li key={label}>
            <svg
              width="40"
              height="40"
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              focusable="false"
            >
              {icon}
            </svg>
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}