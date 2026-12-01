import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiDownload, FiRefreshCw, FiHome } from "react-icons/fi";
import JSZip from "jszip";

import logo from "../assets/logo/logo.svg";
import Preview from "../components/Preview/Preview";
import GIFGenerator from "../components/GIFGenerator/GIFGenerator";
import { frames } from "../data/frames";
import { renderPreviewToImage } from "../utils/canvas";
import {
  downloadBlob,
  downloadDataUrl,
  buildPhotoFilename,
} from "../utils/download";

import "./Result.css";

function Result() {
  const navigate = useNavigate();
  const location = useLocation();

  const layout = location.state?.layout;
  const frameId = location.state?.frame;
  const photos = location.state?.photos ?? [];

  useEffect(() => {
    if (!layout || !frameId || photos.length === 0) {
      navigate("/layout", { replace: true });
    }
  }, [layout, frameId, photos.length, navigate]);

  const [isSaving, setIsSaving] = useState(false);
  const [currentSlide, setCurrentSlide] = useState("strip");
  const [downloadError, setDownloadError] = useState("");

  if (!layout || !frameId || photos.length === 0) return null;

  const frame = (frames[layout] || []).find((f) => f.id === frameId);

  if (!frame) return null;

  const handleDownload = async () => {
    setIsSaving(true);
    setDownloadError("");
    try {
      const dataUrl = await renderPreviewToImage(frame, photos);
      downloadDataUrl(dataUrl, buildPhotoFilename("eclaire"));
    } catch (err) {
      console.error("Failed to export photo strip:", err);
      setDownloadError("The photo strip could not be downloaded. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRetake = () => {
    navigate("/photobooth", {
      state: { layout, frame: frameId, photos },
    });
  };

  const handleStartOver = () => {
    navigate("/");
  };

  const handleDownloadPhoto = (index) => {
    setIsSaving(true);
    setDownloadError("");
    try {
      const photo = photos[index];
      const extension = photo.startsWith("data:image/png") ? "png" : "jpg";
      downloadDataUrl(
        photo,
        buildPhotoFilename(
          `eclaire-photo-${String(index + 1).padStart(2, "0")}`,
          extension,
        ),
      );
    } catch (err) {
      console.error("Failed to download photo:", err);
      setDownloadError("This photo could not be downloaded. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDownloadPhotosZip = async () => {
    setIsSaving(true);
    setDownloadError("");
    try {
      const zip = new JSZip();
      await Promise.all(
        photos.map(async (photo, index) => {
          const response = await fetch(photo);
          if (!response.ok) {
            throw new Error(`Could not read captured photo ${index + 1}.`);
          }

          const photoBlob = await response.blob();
          const extension = photoBlob.type === "image/png" ? "png" : "jpg";
          const photoNumber = String(index + 1).padStart(2, "0");
          zip.file(`eclaire-photo-${photoNumber}.${extension}`, photoBlob);
        }),
      );

      const archive = await zip.generateAsync({
        type: "blob",
        compression: "DEFLATE",
        compressionOptions: { level: 6 },
      });
      downloadBlob(archive, buildPhotoFilename("eclaire-photos", "zip"));
    } catch (err) {
      console.error("Failed to create photo ZIP:", err);
      setDownloadError("The photo ZIP could not be created. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <main className="result">
      <div className="result-overlay" />

      <section className="result-content">
        <img
          src={logo}
          alt="Eclaire"
          className="result-logo"
          draggable="false"
        />

        <h1 className="result-title">{"Your memory is ready .\u141f"}</h1>

        <p className="result-subtitle">
          {"Save it, share it, or take it again \u2014 it's yours to keep."}
        </p>

        {/* Slide Navigation Tabs */}
        <div className="result-slide-tabs">
          <button
            className={`result-tab ${currentSlide === "photos" ? "active" : ""}`}
            onClick={() => setCurrentSlide("photos")}
          >
            Captured Photos
          </button>
          <button
            className={`result-tab ${currentSlide === "strip" ? "active" : ""}`}
            onClick={() => setCurrentSlide("strip")}
          >
            Photo Strip
          </button>
          <button
            className={`result-tab ${currentSlide === "gif" ? "active" : ""}`}
            onClick={() => setCurrentSlide("gif")}
          >
            Animated GIF
          </button>
        </div>

        {/* Slide: Captured Photos */}
        {currentSlide === "photos" && (
          <div className="result-slide-content">
            <div className="result-original-photos">
              {photos.map((photo, index) => (
                <div key={index} className="result-photo-item">
                  <img src={photo} alt={`Captured photo ${index + 1}`} />
                  <button
                    className="result-btn-small"
                    onClick={() => handleDownloadPhoto(index)}
                    disabled={isSaving}
                    aria-label={`Download photo ${index + 1}`}
                    title={`Download photo ${index + 1}`}
                  >
                    <FiDownload size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Slide: Photo Strip */}
        {currentSlide === "strip" && (
          <div className="result-slide-content">
            <div className="result-preview-wrap">
              <Preview frame={frame} photos={photos} />
            </div>
          </div>
        )}

        {/* Slide: Animated GIF */}
        {currentSlide === "gif" && (
          <div className="result-slide-content">
            <GIFGenerator photos={photos} />
          </div>
        )}

        {downloadError && (
          <p className="result-download-error" role="alert">
            {downloadError}
          </p>
        )}

        <div className="result-buttons">
          <button
            className="result-btn secondary"
            onClick={handleRetake}
            disabled={isSaving}
          >
            <FiRefreshCw />
            Retake
          </button>

          {currentSlide !== "gif" && (
            <button
              className="result-btn primary"
              onClick={
                currentSlide === "photos"
                  ? handleDownloadPhotosZip
                  : handleDownload
              }
              disabled={isSaving}
            >
              <FiDownload />
              {isSaving
                ? currentSlide === "photos"
                  ? "Creating ZIP..."
                  : "Saving..."
                : currentSlide === "photos"
                  ? "Download ZIP"
                  : "Download"}
            </button>
          )}

          <button
            className="result-btn secondary"
            onClick={handleStartOver}
            disabled={isSaving}
          >
            <FiHome />
            Start Over
          </button>
        </div>
      </section>

      <footer className="footer">@Weforu 2026</footer>
    </main>
  );
}

export default Result;