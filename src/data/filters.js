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
    css: "saturate(1.25) brightness(1.08) contrast(0.96) sepia(0.18) hue-rotate(-8deg)",
  },
  {
    id: "dreamy-blur",
    label: "dreamy blur",
    css: "brightness(1.1) contrast(0.92) saturate(1.1) blur(0.6px)",
  },
  {
    id: "cyber-pink",
    label: "cyber pink",
    css: "saturate(1.6) contrast(1.15) brightness(1.05) hue-rotate(305deg)",
  },
  {
    id: "mono",
    label: "mono",
    css: "grayscale(1) contrast(1.08) brightness(1.04)",
  },
];

export const defaultFilter = filters[0];
