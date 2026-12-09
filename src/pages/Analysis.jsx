import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ImageUploader from "../components/ImageUploader";
import PhotoGuidelines from "../components/PhotoGuidelines";
import ImagePreview from "../components/ImagePreview";
import "../styles/analysis.css";

const ACCEPT = ["image/jpeg", "image/png", "image/webp"];
const MAX_MB = 5;
const MIN_SIDE = 480;
const BLUR_MIN = 40;
const STEPS = ["Upload photo", "Validate", "Analyze"];

const POLICY = {
  url: "/privacy",
  usage: "To estimate visible skin characteristics and provide skincare guidance.",
  // Fill these in using your actual privacy policy.
  storage: null,
  retention: null,
  deletion: null,
};

const LEAVES = [
  [44, 262, -30, 14, -2, 10, -8, 5],
  [28, 226, -155, 16, -7, -9, -6, -4],
  [52, 176, -40, 13, -4, 12, -10, 6],
  [40, 136, -165, 18, -10, -10, -8, -5],
  [66, 96, -50, 15, -1, 11, -12, 5],
  [58, 60, -160, 17, -9, -8, -10, -4],
  [88, 28, -70, 14, -5, 8, -12, 6],
];

function Botanical({ side }) {
  return (
    <div className={`an-botanical an-botanical--${side}`} aria-hidden="true">
      <svg viewBox="-40 0 200 340" focusable="false">
        <path className="an-stem" d="M14 330C38 250 52 150 96 12" />
        {LEAVES.map(([x, y, rotation, duration, delay, dx, dy, tilt]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${rotation})`}>
            <g
              className="an-leaf"
              style={{
                "--dur": `${duration}s`,
                "--delay": `${delay}s`,
                "--dx": `${dx}px`,
                "--dy": `${dy}px`,
                "--rot": `${tilt}deg`,
              }}
            >
              <path d="M0 0C10-12 28-14 44-6 28 10 10 12 0 0Z" />
              <path d="M4 0H36" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  );
}

async function decodePhoto(file) {
  const url = URL.createObjectURL(file);
  const image = new Image();

  try {
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function measurePhoto(image) {
  const width = 192;
  const height = Math.max(
    3,
    Math.round((image.naturalHeight / image.naturalWidth) * width),
  );
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) throw new Error("Canvas is unavailable");

  context.drawImage(image, 0, 0, width, height);
  const { data } = context.getImageData(0, 0, width, height);
  const gray = new Float32Array(width * height);
  let brightnessSum = 0;

  for (let i = 0; i < gray.length; i++) {
    const offset = i * 4;
    gray[i] =
      0.299 * data[offset] +
      0.587 * data[offset + 1] +
      0.114 * data[offset + 2];
    brightnessSum += gray[i];
  }

  let sum = 0;
  let squaredSum = 0;
  let count = 0;

  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = y * width + x;
      const laplacian =
        4 * gray[i] - gray[i - 1] - gray[i + 1] -
        gray[i - width] - gray[i + width];

      sum += laplacian;
      squaredSum += laplacian * laplacian;
      count++;
    }
  }

  return {
    brightness: brightnessSum / gray.length,
    sharpness: squaredSum / count - (sum / count) ** 2,
  };
}

async function localChecks(file) {
  let image;

  try {
    image = await decodePhoto(file);
  } catch {
    return {
      issues: [
        { code: "decode", message: "We couldn’t open this image. Try another photo." },
      ],
    };
  }

  const { naturalWidth: width, naturalHeight: height } = image;

  if (Math.min(width, height) < MIN_SIDE) {
    return {
      issues: [
        {
          code: "small",
          message: `Use a photo that is at least ${MIN_SIDE}px on its shortest side.`,
        },
      ],
    };
  }

  const { brightness, sharpness } = measurePhoto(image);
  const issues = [];

  if (brightness < 70) {
    issues.push({ code: "dark", message: "Move somewhere brighter and try again." });
  }
  if (brightness > 215) {
    issues.push({ code: "bright", message: "Step out of direct light and try again." });
  }
  if (sharpness < BLUR_MIN) {
    issues.push({ code: "blur", message: "The photo looks blurry. Hold your device steady." });
  }
  if (issues.length) return { issues };

  if (typeof window.FaceDetector !== "function") {
    return { issues, needsServer: true };
  }

  try {
    const detector = new window.FaceDetector({
      fastMode: true,
      maxDetectedFaces: 3,
    });
    const faces = await detector.detect(image);

    if (faces.length === 0) {
      issues.push({ code: "no-face", message: "Face the camera in good light and try again." });
    } else if (faces.length > 1) {
      issues.push({ code: "many", message: "Make sure only one face is in the photo." });
    } else {
      const box = faces[0].boundingBox;
      const faceArea = (box.width * box.height) / (width * height);
      const horizontalOffset = Math.abs((box.x + box.width / 2) / width - 0.5);
      const verticalOffset = Math.abs((box.y + box.height / 2) / height - 0.5);

      if (faceArea < 0.08) {
        issues.push({ code: "far", message: "Move closer so your face fills more of the frame." });
      } else if (Math.max(horizontalOffset, verticalOffset) > 0.2) {
        issues.push({ code: "off-center", message: "Center your face and try again." });
      }
    }

    return { issues, needsServer: false };
  } catch {
    return { issues, needsServer: true };
  }
}

export default function Analysis({ demo = false }) {
  const navigate = useNavigate();
  const mounted = useRef(false);
  const submitting = useRef(false);

  const [file, setFile] = useState(null);
  const [source, setSource] = useState("upload");
  const [consent, setConsent] = useState(false);
  const [check, setCheck] = useState({ state: "idle", issues: [] });
  const [retry, setRetry] = useState(0);
  const [busy, setBusy] = useState(false);
  const [pickError, setPickError] = useState("");
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  function selectFile(nextFile, nextSource = "upload") {
    if (demo || submitting.current) return;

    setPickError("");
    setSubmitError("");

    if (nextFile && !ACCEPT.includes(nextFile.type)) {
      setPickError("Choose a JPG, PNG, or WEBP image.");
      return;
    }

    if (nextFile && nextFile.size > MAX_MB * 1024 * 1024) {
      setPickError(`Choose an image that is ${MAX_MB} MB or smaller.`);
      return;
    }

    setCheck({ state: nextFile ? "checking" : "idle", issues: [] });
    setConsent(false);
    setFile(nextFile);
    setSource(nextSource);
  }

  useEffect(() => {
    if (!file || demo) return;

    let cancelled = false;

    function updateCheck(state, issues = []) {
      if (!cancelled) setCheck({ state, issues });
    }

    async function runChecks() {
      updateCheck("checking");

      try {
        const local = await localChecks(file);
        if (cancelled) return;

        if (local.issues.length) {
          updateCheck("failed", local.issues);
          return;
        }

        if (!local.needsServer) {
          updateCheck("passed");
          return;
        }

        if (!consent) {
          updateCheck("needs-consent");
          return;
        }

        const result = await validatePhoto(file);

        if (result.ok) {
          updateCheck("passed");
        } else {
          updateCheck(
            "failed",
            result.issues?.length
              ? result.issues
              : [{ code: "validation", message: "Try another clear, front-facing photo." }],
          );
        }
      } catch {
        updateCheck("error");
      }
    }

    runChecks();

    return () => {
      cancelled = true;
    };
  }, [file, consent, retry, demo]);

  const canAnalyze =
    Boolean(file) && check.state === "passed" && consent && !busy && !demo;

  async function analyze() {
    if (!canAnalyze || submitting.current) return;

    submitting.current = true;
    setBusy(true);
    setSubmitError("");

    try {
      const { id } = await submitAnalysis(file, { consent: true });

      if (id == null || id === "") throw new Error("Missing analysis ID");
      if (mounted.current) navigate(`/analysis/${encodeURIComponent(id)}`);
    } catch (error) {
      if (mounted.current) {
        setSubmitError(
          error?.code === "SERVICE_UNAVAILABLE"
            ? "The analysis service is unavailable. Please try again later."
            : "We couldn’t complete the analysis. Please try again.",
        );
      }
    } finally {
      submitting.current = false;
      if (mounted.current) setBusy(false);
    }
  }

  const step = !file ? 1 : check.state === "passed" || busy ? 3 : 2;
  const helper = !file
    ? "Add a photo to continue."
    : check.state === "needs-consent"
      ? "Give consent to run the server’s face check."
      : check.state !== "passed"
        ? "Your photo needs to pass validation first."
        : !consent
          ? "Tick the consent box to continue."
          : "";

  const policyRows = [
    [
      "When your photo leaves your device",
      "Your photo is sent when you press Analyze My Skin. If your browser can’t check faces locally, giving consent starts the server’s face check first.",
    ],
    ["What it’s used for", POLICY.usage],
    ["Whether it’s stored", POLICY.storage],
    ["How long it’s kept", POLICY.retention],
    ["How to request deletion", POLICY.deletion],
  ];

  return (
    <div className="an">
      <Botanical side="left" />
      <Botanical side="right" />

      <main className="an-wrap">
        <header className="an-head">
          <p className="an-eyebrow">STEP {step} OF 3</p>
          <h1>Let’s understand <em>your skin.</em></h1>
          <p className="an-sub">
            Upload a clear facial photo to begin your personalized skincare analysis.
          </p>

          <ol className="an-steps" aria-label="Analysis progress">
            {STEPS.map((label, index) => {
              const number = index + 1;
              const state = number < step ? "done" : number === step ? "current" : "todo";

              return (
                <li
                  key={label}
                  className={`an-step is-${state}`}
                  aria-current={state === "current" ? "step" : undefined}
                >
                  <span className="an-dot" aria-hidden="true">
                    {state === "done" ? "✓" : number}
                  </span>
                  <span className="an-step-label">{label}</span>
                </li>
              );
            })}
          </ol>
        </header>

        <div className="an-grid">
          <section className="an-card an-upload" aria-labelledby="an-up-title">
            <ImageUploader
              file={file}
              source={source}
              accept={ACCEPT}
              onFileChange={selectFile}
              disabled={busy || demo}
            />

            {pickError && (
              <p className="an-msg an-msg--bad" role="alert">{pickError}</p>
            )}

            {file && (
              <div className={`an-status is-${check.state}`} role="status">
                {check.state === "checking" && <p>Checking your photo…</p>}
                {check.state === "passed" && <p>Photo looks good. You can continue.</p>}
                {check.state === "needs-consent" && (
                  <p>The face check runs on our server. Tick the consent box to continue.</p>
                )}
                {check.state === "failed" && (
                  <ul>
                    {check.issues.map(({ code, message }) => <li key={code}>{message}</li>)}
                  </ul>
                )}
                {check.state === "error" && (
                  <p>
                    We couldn’t run the photo check.{" "}
                    <button
                      type="button"
                      className="an-link"
                      onClick={() => setRetry((value) => value + 1)}
                    >
                      Try again
                    </button>
                  </p>
                )}
              </div>
            )}

            <label className="an-consent">
              <input
                type="checkbox"
                checked={consent}
                disabled={!file || busy || demo}
                onChange={(event) => {
                  setConsent(event.target.checked);
                  setSubmitError("");
                }}
              />
              <span>
                I agree to send this photo to DermaNourish’s server to be checked
                and analyzed. See “Your privacy matters”.
              </span>
            </label>

            <button
              type="button"
              className="an-btn an-btn--wide"
              disabled={!canAnalyze}
              onClick={analyze}
              aria-describedby="an-helper"
            >
              {busy ? "Analyzing…" : <>Analyze My Skin <span aria-hidden="true">→</span></>}
            </button>

            <p id="an-helper" className="an-helper">
              {!canAnalyze && !busy && !demo ? helper : ""}
            </p>

            <div className="an-msg" role="status">
              {busy && "Uploading your photo and analyzing it…"}
            </div>

            {submitError && (
              <p className="an-msg an-msg--bad" role="alert">{submitError}</p>
            )}

            {demo && <p className="an-demo">Illustrative layout — not a working upload form.</p>}
          </section>

          <aside className="an-side">
            <PhotoGuidelines />

            <section className="an-card an-card--plain" aria-labelledby="an-r-title">
              <h2 id="an-r-title" className="an-h3">Image requirements</h2>
              <ul className="an-req">
                <li>Formats: JPG, PNG, or WebP</li>
                <li>Maximum size: {MAX_MB} MB</li>
                <li>At least {MIN_SIDE}px on the shortest side</li>
                <li>One face, centered and in focus</li>
              </ul>
            </section>

            <section className="an-card an-privacy" aria-labelledby="an-p-title">
              <svg
                width="52" height="52" viewBox="0 0 48 48"
                fill="none" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              >
                <path d="M24 5 9 11v11c0 10 6 17 15 21 9-4 15-11 15-21V11Z" />
                <path d="m17 24 5 5 9-10" />
              </svg>

              <div>
                <h2 id="an-p-title">Your privacy matters</h2>
                <p>Review how your photo is used before starting analysis.</p>
                <details>
                  <summary>How your photo is handled</summary>
                  <dl>
                    {policyRows.map(([term, text]) => (
                      <div key={term}>
                        <dt>{term}</dt>
                        <dd>{text || "See the full privacy policy for details."}</dd>
                      </div>
                    ))}
                  </dl>
                  <Link className="an-link" to={POLICY.url}>Read the full privacy policy</Link>
                </details>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}