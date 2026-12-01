import { useEffect, useRef } from "react";
import { FiCheck } from "react-icons/fi";
import { filters } from "../../data/filters";
import "./FilterBar.css";

/**
 * Vertical (mobile: horizontal) list of filter options.
 * Each option shows a tiny LIVE preview of the user's own camera feed
 * with that filter's CSS applied, so they can see exactly how they'll
 * look before picking a vibe.
 */
function FilterBar({ stream, selected, onSelect }) {
  return (
    <aside className="filterbar">
      <p className="filterbar-title">{"pick ur vibe .\u141f"}</p>

      <div className="filterbar-list">
        {filters.map((filter) => (
          <FilterOption
            key={filter.id}
            filter={filter}
            stream={stream}
            active={selected === filter.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </aside>
  );
}

function FilterOption({ filter, stream, active, onSelect }) {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream;
    }
  }, [stream]);

  return (
    <button
      type="button"
      className={`filter-option ${active ? "active" : ""}`}
      onClick={() => onSelect(filter.id)}
    >
      <span className="filter-thumb">
        {stream ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="filter-thumb-video"
            style={{ filter: filter.css }}
          />
        ) : (
          <span className="filter-thumb-placeholder" />
        )}

        <span className="filter-check">
          <FiCheck />
        </span>
      </span>

      <span className="filter-label">{filter.label}</span>
    </button>
  );
}

export default FilterBar;
