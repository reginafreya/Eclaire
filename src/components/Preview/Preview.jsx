import "./Preview.css";
import { frameSlots } from "../../data/frameSlots";

function Preview({ frame, photos = [] }) {
  if (!frame) return null;

  // `frame.filterCss` comes from the chosen filter id on the Photobooth page.
  // It is applied ONLY during rendering.
  const filterCss = frame.filterCss || "none";

  // Ambil slot posisi langsung dari id frame
  // contoh: 3-glossy-memory -> slot3
  const slots = frameSlots[frame.id] || [];

  return (
    <div className="preview">
      {/* FOTO */}
      {slots.map((slot, index) => (
        <div
          key={index}
          className="preview-slot"
          style={{
            top: slot.top,
            left: slot.left,
            width: slot.width,
            height: slot.height,
          }}
        >
          {photos[index] ? (
            <img
              src={photos[index]}
              alt={`Photo ${index + 1}`}
              className="preview-photo"
              style={{ filter: filterCss }}
            />
          ) : (
            <div className="preview-placeholder">{index + 1}</div>
          )}
        </div>
      ))}

      {/* FRAME */}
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
