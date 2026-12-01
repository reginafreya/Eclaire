import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowLeft, FiArrowRight, FiCheck } from "react-icons/fi";
import logo from "../assets/logo/logo.svg";
import { layouts } from "../data/layouts";
import "./Layout.css";

function Layout() {
  const navigate = useNavigate();
  const [selectedLayout, setSelectedLayout] = useState(null);
  const [pulseLayout, setPulseLayout] = useState(null);

  useEffect(() => {
    if (!pulseLayout) return;

    const timer = window.setTimeout(() => setPulseLayout(null), 1200);
    return () => window.clearTimeout(timer);
  }, [pulseLayout]);

  const handleContinue = () => {
    if (!selectedLayout) return;

    navigate("/frame", {
      state: {
        layout: selectedLayout,
      },
    });
  };

  const handleSelectLayout = (id) => {
    const nextSelected = selectedLayout === id ? null : id;
    setSelectedLayout(nextSelected);
    setPulseLayout(nextSelected ? id : null);
  };

  return (
    <main className="layout">
      <div className="layout-overlay"></div>

      <section className="layout-content">
        {/* Logo */}
        <img
          src={logo}
          alt="Eclaire Logo"
          className="layout-logo"
          draggable="false"
        />

        {/* Title */}
        <h1 className="layout-title">
          How many memories do you want to capture?
        </h1>

        {/* Subtitle */}
        <p className="layout-subtitle">
          Every frame tells a different story.
          <br />
          Pick how you'd like to capture yours.
        </p>

        {/* Layout Grid */}
        <div className="layout-grid">
          {layouts.map((layout, index) => (
            <button
              key={layout.id}
              className={`layout-card ${
                selectedLayout === layout.id ? "active" : ""
              } ${pulseLayout === layout.id ? "pulse" : ""}`}
              style={{
                animationDelay: `${index * 0.12}s`,
              }}
              onClick={() => handleSelectLayout(layout.id)}
            >
              {/* Check */}
              <div className="layout-check">
                <FiCheck />
              </div>

              {/* SVG */}
              <img
                src={layout.icon}
                alt={layout.title}
                className="layout-icon"
                draggable="false"
              />

              {/* Text */}
              <div className="layout-text">
                <span className="layout-name">{layout.title}</span>

                <span className="layout-subname">{layout.subtitle}</span>
              </div>
            </button>
          ))}
        </div>

        <div className="layout-buttons">
          <button className="back-button" onClick={() => navigate(-1)}>
            <FiArrowLeft />
            Back
          </button>

          <button
            className={`continue-button ${selectedLayout ? "show" : ""}`}
            disabled={!selectedLayout}
            onClick={handleContinue}
          >
            Continue
            <FiArrowRight />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">@Weforu 2026</footer>
    </main>
  );
}

export default Layout;
