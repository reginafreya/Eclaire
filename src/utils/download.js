/**
 * Triggers a browser download for a data URL (e.g. produced by
 * renderPreviewToImage / capturePhoto).
 */
export function downloadDataUrl(dataUrl, filename = "eclaire-photobooth.png") {
  if (typeof dataUrl !== "string" || !dataUrl) {
    throw new TypeError("A valid image URL is required for download.");
  }

  const link = document.createElement("a");
  link.href = dataUrl;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function downloadBlob(blob, filename) {
  if (!(blob instanceof Blob)) {
    throw new TypeError("A valid file is required for download.");
  }

  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = objectUrl;
  link.download = filename;

  try {
    document.body.appendChild(link);
    link.click();
  } finally {
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  }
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
