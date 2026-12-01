// ==========================
// Filter Presets
// ==========================
// `css` uses standard CSS filter() functions so the exact same value
// can be used for the live <video> preview AND baked into the
// captured photo via CanvasRenderingContext2D.filter.

export const filters = [
  {
    id: "normal",
    label: "original",
    css: "none",
  },
  {
    id: "soft-pink",
    label: "soft pink",
    css: "saturate(1.55) brightness(1.08) contrast(1.08) sepia(0.16) hue-rotate(-8deg)",
  },
  {
    id: "dreamy-blur",
    label: "dreamy glow",
    css: "brightness(1.12) contrast(1.04) saturate(1.4) sepia(0.08)",
  },
  {
    id: "cyber-pink",
    label: "cyber pink",
    css: "saturate(2) contrast(1.18) brightness(1.08) hue-rotate(305deg)",
  },
  {
    id: "vivid",
    label: "vivid",
    css: "saturate(1.75) contrast(1.12) brightness(1.06)",
  },
  {
    id: "golden-hour",
    label: "golden hour",
    css: "saturate(1.45) contrast(1.08) brightness(1.08) sepia(0.22) hue-rotate(-8deg)",
  },
  {
    id: "mono",
    label: "mono",
    css: "grayscale(1) contrast(1.08) brightness(1.04)",
  },
];

export const defaultFilter = filters[0];
