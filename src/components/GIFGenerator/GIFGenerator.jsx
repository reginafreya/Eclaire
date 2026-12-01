import { useEffect, useRef, useState } from "react";
import { FiDownload, FiPlay } from "react-icons/fi";
import GIF from "gif.js";
import { downloadDataUrl, buildPhotoFilename } from "../../utils/download";
import "./GIFGenerator.css";

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () =>
      reject(new Error("A captured photo could not be loaded."));
    image.src = source;
  });
}

function renderGif(images, onProgress) {
  const firstImage = images[0];
  const scale = Math.min(1, 360 / firstImage.naturalWidth);
  const width = Math.max(1, Math.round(firstImage.naturalWidth * scale));
  const height = Math.max(1, Math.round(firstImage.naturalHeight * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create an image canvas.");
  context.imageSmoothingQuality = "high";

  const gif = new GIF({
    workers: Math.min(4, Math.max(2, navigator.hardwareConcurrency || 2), images.length),
    quality: 20,
    workerScript: "/gif.worker.js",
    width,
    height,
    repeat: 0,
  });

  images.forEach((image, index) => {
    context.clearRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    gif.addFrame(context, { copy: true, delay: 750 });
    onProgress(Math.round(((index + 1) / images.length) * 20));
  });

  return new Promise((resolve, reject) => {
    const timeout = window.setTimeout(() => {
      reject(new Error("GIF generation timed out. Please try again."));
      gif.abort();
    }, 60000);

    gif.on("progress", (value) => {
      onProgress(20 + Math.round(value * 75));
    });
    gif.on("finished", (blob) => {
      window.clearTimeout(timeout);
      resolve(blob);
    });
    gif.on("abort", () => {
      window.clearTimeout(timeout);
      reject(new Error("GIF generation was canceled."));
    });

    try {
      gif.render();
      gif.activeWorkers.forEach((worker) => {
        worker.onerror = () => {
          window.clearTimeout(timeout);
          reject(new Error("The GIF encoder worker failed to start."));
          gif.abort();
        };
      });
    } catch (error) {
      window.clearTimeout(timeout);
      reject(error);
    }
  });
}

function GIFGenerator({ photos }) {
  const [gifData, setGifData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [errorMessage, setErrorMessage] = useState("");
  const gifUrlRef = useRef(null);

  useEffect(
    () => () => {
      if (gifUrlRef.current) URL.revokeObjectURL(gifUrlRef.current);
    },
    [],
  );

  const generateGIF = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);
    setErrorMessage("");
    setGifData(null);
    if (gifUrlRef.current) {
      URL.revokeObjectURL(gifUrlRef.current);
      gifUrlRef.current = null;
    }

    try {
      if (photos.length === 0) {
        throw new Error("There are no photos to animate.");
      }

      const images = await Promise.all(photos.map(loadImage));
      const blob = await renderGif(images, setProgress);
      const url = URL.createObjectURL(blob);
      gifUrlRef.current = url;
      setGifData(url);
      setProgress(100);
    } catch (err) {
      console.error("Failed to generate GIF:", err);
      setProgress(0);
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "GIF generation failed. Please try again.",
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadGIF = () => {
    if (!gifData) return;
    try {
      downloadDataUrl(
        gifData,
        buildPhotoFilename("eclaire-animation", "gif"),
      );
    } catch (err) {
      console.error("Failed to download GIF:", err);
      setErrorMessage("The GIF could not be downloaded. Please try again.");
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
          {errorMessage && (
            <p className="gif-error" role="alert">
              {errorMessage}
            </p>
          )}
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
            <button
              className="gif-btn secondary"
              onClick={generateGIF}
              disabled={isGenerating}
            >
              <FiPlay size={18} />
              {isGenerating ? `Generating... ${progress}%` : "Regenerate"}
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
