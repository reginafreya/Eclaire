import { useEffect, useRef, useState } from "react";
import { FiCamera } from "react-icons/fi";
import "./CaptureButton.css";

/**
 * Self-contained capture button with a built-in 3-2-1 countdown.
 *
 * - onCapture(): called the instant the countdown hits 0 — this is
 *   when the parent should actually grab the photo from the video feed.
 * - onCountdownChange(value): fired on every tick (3, 2, 1, null) so the
 *   parent can show a big countdown number over the camera preview.
 */
function CaptureButton({
  onCapture,
  onCountdownChange,
  disabled = false,
  countdownSeconds = 3,
  label = "Say Eclaire .\u141f",
}) {
  const [isCounting, setIsCounting] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const tick = (value) => {
    onCountdownChange?.(value);

    if (value <= 0) {
      setIsCounting(false);
      onCapture?.();
      return;
    }

    timerRef.current = window.setTimeout(() => tick(value - 1), 800);
  };

  const handleClick = () => {
    if (disabled || isCounting) return;
    setIsCounting(true);
    tick(countdownSeconds);
  };

  return (
    <button
      type="button"
      className={`capture-button ${isCounting ? "counting" : ""}`}
      onClick={handleClick}
      disabled={disabled || isCounting}
    >
      <span className="capture-icon">
        <FiCamera />
      </span>
      <span className="capture-label">
        {isCounting ? "Get ready..." : label}
      </span>
    </button>
  );
}

export default CaptureButton;