import { useEffect, useRef } from "react";
import "./Preview.css";
import { frameDimensions, frameSlots } from "../../data/frameSlots";

function Preview({
  frame,
  photos = [],
  liveStream,
  liveSlotIndex = -1,
  filterCss = "none",
}) {
  const liveVideoRef = useRef(null);

  useEffect(() => {
    if (liveVideoRef.current && liveStream) {
      liveVideoRef.current.srcObject = liveStream;
    }
  }, [liveStream, liveSlotIndex]);

  if (!frame) return null;

  const slots = frameSlots[frame.id] || [];
  const dimensions = frameDimensions[frame.id];

  if (!dimensions) return null;

  return (
    <div
      className={`preview preview-layout-${
        frame.layout || frame.id.split("-")[0]
      }`}
      style={{ aspectRatio: `${dimensions.width} / ${dimensions.height}` }}
    >
      {slots.map((slot, index) => (
        <div
          key={index}
          className="preview-slot"
          style={{
            top: `${(slot.top / dimensions.height) * 100}%`,
            left: `${(slot.left / dimensions.width) * 100}%`,
            width: `${(slot.width / dimensions.width) * 100}%`,
            height: `${(slot.height / dimensions.height) * 100}%`,
          }}
        >
          {liveSlotIndex === index && liveStream ? (
            <video
              ref={liveVideoRef}
              autoPlay
              playsInline
              muted
              className="preview-live-photo"
              style={{ filter: filterCss }}
            />
          ) : photos[index] ? (
            <img
              src={photos[index]}
              alt={`Photo ${index + 1}`}
              className="preview-photo"
            />
          ) : (
            <div className="preview-placeholder">{index + 1}</div>
          )}
        </div>
      ))}

      <img
        src={frame.image}
        alt={frame.title}
        className="preview-frame"
        draggable={false}
      />
    </div>
  );
}

export default Preview;
