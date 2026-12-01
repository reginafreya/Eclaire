/**
 * Triggers a browser download for a data URL (e.g. produced by
 * renderPreviewToImage / capturePhoto).
 */
export function downloadDataUrl(dataUrl, filename = "eclaire-photobooth.png") {
  if (!dataUrl) return;

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Builds a friendly, collision-resistant filename like:
 * eclaire-2026-06-27-1530.png
 */
export function buildPhotoFilename(prefix = "eclaire", extension = "png") {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");

  const stamp = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(
    now.getDate(),
  )}-${pad(now.getHours())}${pad(now.getMinutes())}`;

  const normalizedExtension = extension.replace(/^\./, "");
  return `${prefix}-${stamp}.${normalizedExtension}`;
}
