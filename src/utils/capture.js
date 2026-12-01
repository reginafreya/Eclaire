/**
 * Capture the current frame of a <video> element into a JPEG data URL.
 *
 * - Bakes the selected filter directly into the pixels (via
 *   CanvasRenderingContext2D.filter) so the saved photo matches what
 *   the user saw live.
 * - Mirrors the image horizontally to match the mirrored live preview
 *   (`.camera-video { transform: scaleX(-1) }`), so faces/poses in the
 *   saved photo look the same as what the user saw on screen.
 */
export function capturePhoto(videoEl, filterCss = "none") {
  if (!videoEl || !videoEl.videoWidth) return null;

  const width = videoEl.videoWidth;
  const height = videoEl.videoHeight;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");

  // Mirror horizontally to match the on-screen preview.
  ctx.translate(width, 0);
  ctx.scale(-1, 1);

  // Bake in the live filter (supported in all modern browsers).
  if ("filter" in ctx) {
    ctx.filter = filterCss || "none";
  }

  ctx.drawImage(videoEl, 0, 0, width, height);

  return canvas.toDataURL("image/jpeg", 0.92);
}
