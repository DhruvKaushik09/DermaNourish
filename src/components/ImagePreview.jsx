import { useEffect, useState } from "react";

export default function ImagePreview({
  file,
  source,
  disabled = false,
  onBrowse,
  onRemove,
  onRetake,
}) {
  const [preview, setPreview] = useState(null);
  const [failedUrl, setFailedUrl] = useState("");

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreview({ file, url });
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const url = preview?.file === file ? preview.url : "";
  const failed = Boolean(url && failedUrl === url);

  return (
    <div className="an-preview">
      {failed ? (
        <p className="an-msg an-msg--bad" role="alert">
          We couldn’t display this photo. Choose a different image.
        </p>
      ) : (
        url && (
          <div className="an-frame">
            <img
              src={url}
              alt="Preview of your selected photo"
              onError={() => setFailedUrl(url)}
            />
          </div>
        )
      )}

      <p className="an-meta">
        {file.name} · {(file.size / (1024 * 1024)).toFixed(1)} MB
      </p>

      <div className="an-row">
        <button type="button" className="an-btn" disabled={disabled} onClick={onBrowse}>
          Change Image
        </button>
        <button
          type="button"
          className="an-btn an-btn--tint"
          disabled={disabled}
          onClick={onRemove}
        >
          Remove
        </button>
        {source === "camera" && (
          <button
            type="button"
            className="an-btn an-btn--tint"
            disabled={disabled}
            onClick={onRetake}
          >
            Retake
          </button>
        )}
      </div>
    </div>
  );
}