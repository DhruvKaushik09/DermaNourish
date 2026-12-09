import { useEffect, useRef, useState } from "react";
import ImagePreview from "./ImagePreview";

function stopStream(stream) {
  stream?.getTracks().forEach((track) => track.stop());
}

export default function ImageUploader({
  file,
  source = "upload",
  accept = ["image/jpeg", "image/png", "image/webp"],
  onFileChange,
  disabled = false,
}) {
  const inputRef = useRef(null);
  const videoRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!cameraOpen || disabled) return;

    let cancelled = false;
    let stream;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: { ideal: "user" },
            width: { ideal: 1280 },
            height: { ideal: 960 },
          },
          audio: false,
        });

        if (cancelled || !videoRef.current) {
          stopStream(stream);
          return;
        }

        videoRef.current.srcObject = stream;
      } catch (cameraError) {
        if (cancelled) return;

        setCameraOpen(false);
        setError(
          cameraError.name === "NotAllowedError"
            ? "Camera access was denied. Allow it in your browser or browse for a photo."
            : "We couldn’t start the camera. Use Browse Image instead.",
        );
      }
    }

    startCamera();

    return () => {
      cancelled = true;
      stopStream(stream);
    };
  }, [cameraOpen, disabled]);

  function browse() {
    inputRef.current?.click();
  }

  function closeCamera() {
    setCameraOpen(false);
    setCameraReady(false);
  }

  function openCamera() {
    if (disabled) return;

    if (!navigator.mediaDevices?.getUserMedia) {
      setError("Camera access is unavailable here. Use Browse Image instead.");
      return;
    }

    setError("");
    setCameraReady(false);
    setCameraOpen(true);
  }

  function selectFile(nextFile, nextSource = "upload") {
    if (!nextFile || disabled) return;

    setError("");
    closeCamera();
    onFileChange(nextFile, nextSource);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);

    if (disabled) return;

    const { files } = event.dataTransfer;
    if (files.length > 1) {
      setError("Choose one photo at a time.");
      return;
    }

    selectFile(files[0]);
  }

  function capture() {
    const video = videoRef.current;
    if (disabled || !cameraReady || !video?.videoWidth) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const context = canvas.getContext("2d");

    if (!context) {
      setError("We couldn’t capture the photo. Use Browse Image instead.");
      return;
    }

    context.drawImage(video, 0, 0);
    canvas.toBlob(
      (blob) => {
        if (videoRef.current !== video) return;

        if (!blob) {
          setError("We couldn’t capture the photo. Please try again.");
          return;
        }

        selectFile(new File([blob], "camera-photo.jpg", { type: "image/jpeg" }), "camera");
      },
      "image/jpeg",
      0.92,
    );
  }

  return (
    <>
      <h2 id="an-up-title">Upload your facial image</h2>
      <p className="an-lead">Choose a clear, front-facing image of your face.</p>

      <input
        ref={inputRef}
        className="an-file"
        type="file"
        accept={accept.join(",")}
        hidden
        disabled={disabled}
        onChange={(event) => {
          const selected = event.currentTarget.files?.[0];
          event.currentTarget.value = "";
          selectFile(selected);
        }}
      />

      {cameraOpen && !disabled ? (
        <div className="an-camera">
          <video
            ref={videoRef}
            autoPlay
            muted
            playsInline
            aria-label="Live camera preview"
            onCanPlay={() => setCameraReady(true)}
          />

          {!cameraReady && (
            <p className="an-camera-note" role="status">Starting camera…</p>
          )}

          <div className="an-row">
            <button type="button" className="an-btn" disabled={!cameraReady} onClick={capture}>
              Capture
            </button>
            <button type="button" className="an-btn an-btn--tint" onClick={closeCamera}>
              Cancel
            </button>
          </div>
        </div>
      ) : file ? (
        <ImagePreview
          file={file}
          source={source}
          disabled={disabled}
          onBrowse={browse}
          onRetake={openCamera}
          onRemove={() => {
            setError("");
            onFileChange(null);
          }}
        />
      ) : (
        <>
          <div
            className={`an-drop${dragging ? " is-over" : ""}`}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = disabled ? "none" : "copy";
              if (!disabled) setDragging(true);
            }}
            onDragLeave={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setDragging(false);
            }}
            onDrop={handleDrop}
          >
            <svg
              width="54" height="54" viewBox="0 0 48 48"
              fill="none" stroke="currentColor" strokeWidth="1.6"
              strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
            >
              <path d="M24 30V8M15 16l9-9 9 9M8 28v8a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4v-8" />
            </svg>
            <p className="an-drop-title">Drag and drop your image here</p>
            <p className="an-drop-sub">
              or{" "}
              <button type="button" className="an-link" disabled={disabled} onClick={browse}>
                browse files
              </button>{" "}
              from your device
            </p>
            <p className="an-drop-types">JPG · PNG · WEBP</p>
          </div>

          <div className="an-row an-row--2">
            <button type="button" className="an-btn" disabled={disabled} onClick={browse}>
              Browse Image
            </button>
            <button
              type="button"
              className="an-btn an-btn--tint"
              disabled={disabled}
              onClick={openCamera}
            >
              <svg
                width="22" height="22" viewBox="0 0 24 24"
                fill="none" stroke="currentColor" strokeWidth="1.6"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
              >
                <path d="M3 8a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                <circle cx="12" cy="13" r="3.5" />
              </svg>
              Open Camera
            </button>
          </div>
        </>
      )}

      {error && <p className="an-msg an-msg--bad" role="alert">{error}</p>}
    </>
  );
}