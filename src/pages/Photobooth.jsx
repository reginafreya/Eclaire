import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";

import logo from "../assets/logo/logo.svg";
import Camera from "../components/Camera/Camera";
import CaptureButton from "../components/CaptureButton/CaptureButton";
import FilterBar from "../components/Filterbar/FilterBar";

import { layouts } from "../data/layouts";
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
  const frame = location.state?.frame;

  useEffect(() => {
    if (!layout || !frame) navigate("/layout", { replace: true });
  }, [layout, frame, navigate]);

  const shotsNeeded = layouts.find((l) => l.id === layout)?.shots ?? 1;

  const videoRef = useRef(null);

  const [stream, setStream] = useState(null);
  const [photos, setPhotos] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState(null);

  const [countdownValue, setCountdownValue] = useState(null);
  const [flash, setFlash] = useState(false);
  const [isDone] = useState(false);

  // Once enough photos are captured, hand off to the Result page.
  // useEffect(() => {
  //   if (!isDone && photos.length >= shotsNeeded && shotsNeeded > 0) {
  //     const timer = window.setTimeout(() => {
  //       setIsDone(true);
  //       navigate("/result", {
  //         state: { layout, frame, photos },
  //       });
  //     }, 1000);

  //     return () => window.clearTimeout(timer);
  //   }
  // }, [photos, shotsNeeded, isDone, layout, frame, navigate]);

  if (!layout || !frame) return null;

  const handleCaptureNow = () => {
    // Save ORIGINAL photo pixels (no filter baked in).
    // Filters are applied only during rendering on the Result page.
    const dataUrl = capturePhoto(videoRef.current, "none");

    if (!dataUrl) return;

    setPhotos((prev) => [...prev, dataUrl]);

    setFlash(true);
    window.setTimeout(() => setFlash(false), 220);
  };

  const handleRetakePhoto = (index) => {
    // Replace only the selected slot: keep array length stable.
    // Immediately re-open the capture flow by clearing the slot (empty placeholder)
    // so the user can capture again for that same position.
    setPhotos((prev) => {
      const next = [...prev];
      next[index] = null;
      return next;
    });
  };

  const remaining = Math.max(shotsNeeded - photos.filter(Boolean).length, 0);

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
          {isDone
            ? "Got it! Putting your memories together..."
            : `Photo ${Math.min(photos.length + 1, shotsNeeded)} of ${shotsNeeded} \u2014 strike your best pose`}
        </p>

        <div className="photobooth-progress">
          {Array.from({ length: shotsNeeded }).map((_, i) => (
            <span
              key={i}
              className={`progress-dot ${i < photos.length ? "filled" : ""}`}
            />
          ))}
        </div>

        <div className="photobooth-stage">
          {/* Retake Panel */}
          <div className="photobooth-retake-panel">
            <h3 className="retake-panel-title">Captured</h3>
            <div className="retake-photos-grid">
              {photos.map((photo, index) => (
                <div key={index} className="retake-photo-item">
                  <img src={photo} alt={`Photo ${index + 1}`} />
                  <button
                    className="retake-photo-btn"
                    onClick={() => handleRetakePhoto(index)}
                    title="Retake this photo"
                  >
                    Retake
                  </button>
                  <span className="retake-photo-number">{index + 1}</span>
                </div>
              ))}
              {Array.from({
                length: Math.max(
                  0,
                  shotsNeeded - photos.filter(Boolean).length,
                ),
              }).map((_, index) => (
                <div
                  key={`empty-${index}`}
                  className="retake-photo-item empty"
                  style={{ pointerEvents: "none" }}
                >
                  <span>+</span>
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

              {flash && <div className="photobooth-flash" />}

              {photos.length > 0 && (
                <div className="photobooth-history">
                  {photos
                    .slice(-2)
                    .reverse()
                    .map((photo, i) => (
                      <img
                        key={photos.length - i}
                        src={photo}
                        alt="Recent capture"
                        className="photobooth-history-photo"
                        style={{ zIndex: 2 - i }}
                      />
                    ))}
                </div>
              )}
            </div>

            <CaptureButton
              onCapture={handleCaptureNow}
              onCountdownChange={setCountdownValue}
              disabled={isDone || remaining === 0}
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
            disabled={isDone}
          >
            <FiArrowLeft />
            Back
          </button>

          <button
            className="nav-button continue-button"
            disabled={photos.filter(Boolean).length !== shotsNeeded}
            onClick={() =>
              navigate("/result", {
                state: {
                  layout,
                  frame,
                  photos: photos.filter(Boolean),
                  selectedFilter,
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
