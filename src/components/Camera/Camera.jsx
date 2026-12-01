import { useEffect, useRef, useState } from "react";
import { FiCamera } from "react-icons/fi";
import "./Camera.css";

function Camera({ videoRef, onStream }) {
  const localVideoRef = useRef(null);
  const ref = videoRef || localVideoRef;

  const streamRef = useRef(null);
  const mountedRef = useRef(false);
  const requestIdRef = useRef(0);
  const [status, setStatus] = useState("prompt");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      requestIdRef.current += 1;
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    };
  }, []);

  const requestCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setErrorMessage(
        "Browser ini belum mendukung kamera. Buka Eclaire melalui HTTPS atau localhost.",
      );
      setStatus("error");
      return;
    }

    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    setStatus("loading");
    setErrorMessage("");

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1080 },
          height: { ideal: 1920 },
        },
        audio: false,
      });

      if (!mountedRef.current || requestId !== requestIdRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }

      streamRef.current = stream;
      if (ref.current) ref.current.srcObject = stream;
      onStream?.(stream);
      setStatus("ready");
    } catch (error) {
      console.error("Camera access failed:", error);
      if (!mountedRef.current || requestId !== requestIdRef.current) return;

      const errorName = error instanceof Error ? error.name : "";
      if (
        errorName === "NotFoundError" ||
        errorName === "DevicesNotFoundError"
      ) {
        setErrorMessage("Kamera tidak ditemukan. Pastikan kamera terhubung.");
      } else if (errorName === "NotReadableError") {
        setErrorMessage(
          "Kamera sedang dipakai aplikasi lain. Tutup aplikasi tersebut lalu coba lagi.",
        );
      } else if (
        errorName === "NotAllowedError" ||
        errorName === "PermissionDeniedError" ||
        errorName === "SecurityError"
      ) {
        setErrorMessage(
          "Izin kamera belum diberikan. Izinkan kamera situs ini di pengaturan browser, lalu coba lagi.",
        );
      } else {
        setErrorMessage(
          "Kamera belum bisa dibuka. Periksa kamera dan pengaturan izin browser.",
        );
      }
      setStatus("error");
    }
  };

  return (
    <div className="camera">
      {status === "prompt" && (
        <div className="camera-permission">
          <div className="camera-permission-icon">
            <FiCamera />
          </div>
          <h3>Boleh pakai kameramu?</h3>
          <p>
            Eclaire perlu akses kamera untuk mengambil foto. Ketuk tombol, lalu
            pilih <strong>Izinkan</strong> pada pop-up browser.
          </p>
          <button
            className="camera-permission-action"
            type="button"
            onClick={requestCamera}
          >
            <FiCamera />
            Izinkan kamera
          </button>
        </div>
      )}

      {status === "loading" && (
        <div className="camera-loading">
          <div className="camera-spinner"></div>
          <p>Menyiapkan kamera...</p>
        </div>
      )}

      {status === "error" && (
        <div className="camera-error">
          <h3>Kamera belum tersedia</h3>
          <p>{errorMessage}</p>
          <button
            className="camera-permission-action"
            type="button"
            onClick={requestCamera}
          >
            Coba lagi
          </button>
        </div>
      )}

      <video
        ref={ref}
        autoPlay
        playsInline
        muted
        className={`camera-video ${status !== "ready" ? "hidden" : ""}`}
      />
    </div>
  );
}

export default Camera;