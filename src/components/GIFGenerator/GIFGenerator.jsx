import { useState } from "react";
import { FiDownload, FiPlay } from "react-icons/fi";
import GIF from "gif.js";
import { downloadDataUrl, buildPhotoFilename } from "../../utils/download";
import "./GIFGenerator.css";

function GIFGenerator({ photos, filterCss = "none" }) {
  const [gifData, setGifData] = useState(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);

  const generateGIF = async () => {
    // Apply filter during GIF rendering so saved original photos stay unmodified.

    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);

    try {
      const gif = new GIF({
        workers: 2,
        quality: 10,
        workerScript: "/gif.worker.js",
        width: photos[0]?.width || 400,
        height: photos[0]?.height || 300,
      });

      const ctx = document.createElement("canvas").getContext("2d");
      const applyFilterToCanvas = (img) => {
        if (!ctx) return img;
        const w = img.naturalWidth || img.width;
        const h = img.naturalHeight || img.height;
        ctx.canvas.width = w;
        ctx.canvas.height = h;
        if ("filter" in ctx) {
          ctx.filter = filterCss || "none";
        }
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        const out = new Image();
        out.src = ctx.canvas.toDataURL("image/png");
        return out;
      };

      photos.forEach((photo, index) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = photo;
        img.onload = () => {
          const filteredImg = applyFilterToCanvas(img);
          gif.addFrame(filteredImg || img, { delay: 800 });

          setProgress(Math.round(((index + 1) / photos.length) * 80));
        };
      });

      gif.on("finished", (blob) => {
        const url = URL.createObjectURL(blob);
        setGifData(url);
        setProgress(100);
        setIsGenerating(false);
      });

      gif.on("error", (error) => {
        console.error("GIF generation error:", error);
        setIsGenerating(false);
        setProgress(0);
      });

      gif.render();
    } catch (err) {
      console.error("Failed to generate GIF:", err);
      setIsGenerating(false);
      setProgress(0);
    }
  };

  const handleDownloadGIF = async () => {
    if (!gifData) return;
    try {
      downloadDataUrl(gifData, buildPhotoFilename("animation", ".gif"));
    } catch (err) {
      console.error("Failed to download GIF:", err);
    }
  };

  return (
    <div className="gif-generator">
      {!gifData ? (
        <div className="gif-preview-placeholder">
          <div className="gif-icon">🎬</div>
          <p className="gif-message">
            {isGenerating
              ? `Generating GIF... ${progress}%`
              : "Create an animated GIF from your photos"}
          </p>
          <button
            className="gif-btn primary"
            onClick={generateGIF}
            disabled={isGenerating}
          >
            <FiPlay size={18} />
            {isGenerating ? "Generating..." : "Generate GIF"}
          </button>
        </div>
      ) : (
        <div className="gif-result">
          <img
            src={gifData}
            alt="Generated GIF preview"
            className="gif-preview"
          />
          <div className="gif-actions">
            <button className="gif-btn secondary" onClick={generateGIF}>
              <FiPlay size={18} />
              Regenerate
            </button>
            <button className="gif-btn primary" onClick={handleDownloadGIF}>
              <FiDownload size={18} />
              Download GIF
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GIFGenerator;
