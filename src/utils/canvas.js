import html2canvas from "html2canvas";

/**
 * Renders a DOM node (the <Preview> element — photos + frame overlay)
 * into a single flattened PNG data URL, ready for download.
 *
 * Using html2canvas instead of manually re-drawing on a <canvas> means
 * the exported image always matches exactly what's on screen, even if
 * slot positions/frame art change later.
 */
export async function renderPreviewToImage(node, scale = 3) {
  if (!node) return null;

  const canvas = await html2canvas(node, {
    backgroundColor: null,
    useCORS: true,
    scale,
  });

  return canvas.toDataURL("image/png");
}
