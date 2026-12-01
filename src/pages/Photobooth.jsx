import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

import logo from "../assets/logo/logo.svg";
import Camera from "../components/Camera/Camera";
import CaptureButton from "../components/CaptureButton/CaptureButton";
import FilterBar from "../components/Filterbar/FilterBar";
import Preview from "../components/Preview/Preview";

import { layouts } from "../data/layouts";
import { frames } from "../data/frames";
import { defaultFilter } from "../data/filters";
import { getFilterCss } from "../utils/filters";
import { capturePhoto } from "../utils/capture";

import "./Photobooth.css";

function Photobooth() {
  const navigate = useNavigate();
  const location = useLocation();

  // Layout & frame were already chosen on previous steps — we only
  // need them to know how many shots to take and to forward along
  // to the Result page. No layout picker is shown on this page.
  const layout = location.state?.layout;
  const frameId = location.state?.frame;
  const frame = (frames[layout] || []).find((item) => item.id === frameId);

  useEffect(() => {
    if (!layout) {
      navigate("/layout", { replace: true });
    } else if (!frame) {
      navigate("/frame", { replace: true, state: { layout } });
    }
  }, [layout, frame, navigate]);

  const shotsNeeded = layouts.find((l) => l.id === layout)?.shots ?? 1;

  const videoRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [photos, setPhotos] = useState(() => {
    const previousPhotos = location.state?.photos;
    return Array.isArray(previousPhotos) &&
      previousPhotos.length === shotsNeeded
      ? [...previousPhotos]
      : Array(shotsNeeded).fill(null);
  });
  const [selectedFilter, setSelectedFilter] = useState(defaultFilter.id);

  const [countdownValue, setCountdownValue] = useState(null);
  const [flash, setFlash] = useState(false);

  if (!layout || !frame) return null;

  const handleCaptureNow = () => {
    const dataUrl = capturePhoto(videoRef.current, filterCss);

    if (!dataUrl) return;

    setPhotos((prev) => {
      const next = [...prev];
      const emptySlot = next.findIndex((photo) => !photo);
      if (emptySlot >= 0) next[emptySlot] = dataUrl;
      return next;
    });

    setFlash(true);
    window.setTimeout(() => setFlash(false), 220);
  };

  const handleRetakePhoto = (index) => {
    setPhotos((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  const photoCount = photos.filter(Boolean).length;
  const remaining = Math.max(shotsNeeded - photoCount, 0);
  const nextPhotoIndex = photos.findIndex((photo) => !photo);
  const nextPhotoNumber =
    nextPhotoIndex < 0 ? shotsNeeded : nextPhotoIndex + 1;

  const filterCss = getFilterCss(selectedFilter ?? defaultFilter.id);

  return (
    <main className="photobooth">
      <div className="photobooth-overlay" />

      <section className="photobooth-content">
        <img
          src={logo}
          alt="Eclaire"
          className="photobooth-logo"
          draggable="false"
        />

        <h1 className="photobooth-title">Smile, you're on camera!</h1>

        <p className="photobooth-subtitle">
          {`Photo ${nextPhotoNumber} of ${shotsNeeded} \u2014 strike your best pose`}
        </p>

        <div className="photobooth-progress">
          {Array.from({ length: shotsNeeded }).map((_, i) => (
            <span
              key={i}
              className={`progress-dot ${photos[i] ? "filled" : ""}`}
            />
          ))}
        </div>

        <div className="photobooth-stage">
          {/* Retake Panel */}
          <div className="photobooth-retake-panel">
            <h3 className="retake-panel-title">Captured</h3>
            <div className="retake-photos-grid">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className={`retake-photo-item ${photo ? "" : "empty"}`}
                >
                  {photo ? (
                    <>
                      <img src={photo} alt={`Photo ${index + 1}`} />
                      <button
                        className="retake-photo-btn"
                        onClick={() => handleRetakePhoto(index)}
                        title="Retake this photo"
                      >
                        Retake
                      </button>
                    </>
                  ) : (
                    <span>+</span>
                  )}
                  <span className="retake-photo-number">{index + 1}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="photobooth-camera-column">
            <div className="photobooth-camera-frame">
              <div
                className="photobooth-camera-filtered"
                style={{ filter: filterCss }}
              >
                <Camera videoRef={videoRef} onStream={setStream} />
              </div>

              {countdownValue != null && countdownValue > 0 && (
                <div className="photobooth-countdown">{countdownValue}</div>
              )}

              <div className="frame-guide-card">
                <p className="frame-guide-title">
                  <span>Frame guide</span>
                  <strong>
                    {nextPhotoIndex < 0
                      ? "Complete"
                      : `Photo ${nextPhotoNumber}/${shotsNeeded}`}
                  </strong>
                </p>
                <Preview
                  frame={frame}
                  photos={photos}
                  liveStream={stream}
                  liveSlotIndex={nextPhotoIndex}
                  filterCss={filterCss}
                />
              </div>

              {flash && <div className="photobooth-flash" />}
            </div>

            <CaptureButton
              onCapture={handleCaptureNow}
              onCountdownChange={setCountdownValue}
              disabled={remaining === 0 || !stream}
            />
          </div>

          <FilterBar
            stream={stream}
            selected={selectedFilter}
            onSelect={setSelectedFilter}
          />
        </div>

        <div
          className={`photobooth-nav-row ${
            photos.filter(Boolean).length >= shotsNeeded ? "has-next" : ""
          }`}
        >
          <button
            className="nav-button back-button"
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft />
            Back
          </button>

          <button
            className="nav-button continue-button"
            disabled={photoCount !== shotsNeeded}
            onClick={() =>
              navigate("/result", {
                state: {
                  layout,
                  frame: frameId,
                  photos: photos.filter(Boolean),
                },
              })
            }
          >
            Next
          </button>
        </div>
      </section>

      <footer className="footer">@Weforu 2026</footer>
    </main>
  );
}

export default Photobooth;
