import { useState } from "react";
import "../styles/star-image.css";

export default function StarImage({ image, onClick }) {
  // "loading" | "loaded" | "error"
  const [status, setStatus] = useState("loading");

  return (
    <>
      {status === "loading" && (
        <div className="image-placeholder" role="status">
          <span className="image-spinner" aria-label="Loading image"></span>
        </div>
      )}
      {status === "error" && (
        <div className="image-placeholder">
          <span className="image-error">Image could not be loaded</span>
        </div>
      )}
      {/* Always mounted: the browser must load it, and Atropos needs it */}
      <img
        data-atropos-offset="-3"
        className={
          status === "loaded" ? "star-image" : "star-image star-image-pending"
        }
        src={image.url}
        alt={image.description}
        onLoad={() => setStatus("loaded")}
        onError={() => setStatus("error")}
        onClick={onClick}
      />
    </>
  );
}
