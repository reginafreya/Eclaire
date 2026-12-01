import { useEffect, useRef, useState } from "react";
import "./Camera.css";

function Camera({ videoRef, onStream }) {
  const localVideoRef = useRef(null);
  const ref = videoRef || localVideoRef;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let stream;

    async function startCamera() {
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user",
            width: { ideal: 1080 },
            height: { ideal: 1920 },
          },
          audio: false,
        });

        if (ref.current) {
          ref.current.srcObject = stream;
        }

        onStream?.(stream);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError("Camera permission denied.");
        setLoading(false);
      }
    }

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [ref, onStream]);

  return (
    <div className="camera">

      {loading && (
        <div className="camera-loading">
          <div className="camera-spinner"></div>
          <p>Opening Camera...</p>
        </div>
      )}

      {error && (
        <div className="camera-error">
          <h3>Camera Unavailable</h3>
          <p>{error}</p>
        </div>
      )}

      <video
        ref={ref}
        autoPlay
        playsInline
        muted
        className={`camera-video ${
          loading || error ? "hidden" : ""
        }`}
      />

    </div>
  );
}

export default Camera;