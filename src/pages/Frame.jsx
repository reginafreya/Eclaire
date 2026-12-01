import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import logo from "../assets/logo/logo.svg";
import { frames } from "../data/frames";
import "./Frame.css";

function Frame() {
  const navigate = useNavigate();
  const location = useLocation();

  const layout = location.state?.layout;

  useEffect(() => {
    if (!layout) navigate("/layout", { replace: true });
  }, [layout, navigate]);

  const [selectedFrame, setSelectedFrame] = useState(
    location.state?.frame ?? null,
  );
  const [pulse, setPulse] = useState(null);

  useEffect(() => {
    if (!pulse) return;
    const timer = setTimeout(() => setPulse(null), 1200);
    return () => clearTimeout(timer);
  }, [pulse]);

  if (!layout) return null;

  const frameList = frames[layout] || [];

  const handleSelect = (id) => {
    const next = selectedFrame === id ? null : id;
    setSelectedFrame(next);
    setPulse(next);
  };

  const handleContinue = () => {
    if (!selectedFrame) return;
    navigate("/photobooth", {
      state: {
        layout,
        frame: selectedFrame,
      },
    });
  };

  return (
    <main className="frame">
      <div className="frame-overlay" />

      <section className="frame-content">
        <img
          src={logo}
          alt="Eclaire"
          className="frame-logo"
          draggable="false"
        />

        <h1 className="frame-title">Choose your favorite frame</h1>

        <p className="frame-subtitle">
          Pick a design that matches your memories.
        </p>

        <div className="frame-grid">
          {frameList.map((item, index) => (
            <button
              key={item.id}
              className={`frame-card ${
                selectedFrame === item.id ? "active" : ""
              } ${pulse === item.id ? "pulse" : ""}`}
              style={{ animationDelay: `${index * 0.08}s` }}
              onClick={() => handleSelect(item.id)}
            >
              <div className="frame-check">
                <FiCheck />
              </div>

              <div className="frame-preview">
                <img
                  src={item.image}
                  alt={item.title}
                  className="frame-image"
                  draggable="false"
                />
              </div>

              <div className="frame-info">
                <h3 className="frame-name">{item.title}</h3>

                <span className="frame-layout">{item.subtitle}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="frame-buttons">
          <button className="back-button" onClick={() => navigate(-1)}>
            <FiArrowLeft />
            Back
          </button>

          <button
            className={`continue-button ${selectedFrame ? "show" : ""}`}
            disabled={!selectedFrame}
            onClick={handleContinue}
          >
            Continue
            <FiArrowRight />
          </button>
        </div>
      </section>

      <footer className="footer">
          @Weforu 2026
        </footer>
    </main>
  );
}

export default Frame;
