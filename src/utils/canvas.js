import { frameDimensions, frameSlots } from "../data/frameSlots";

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("An image could not be loaded."));
    image.src = source;
  });
}

function drawCover(context, image, x, y, width, height) {
  const scale = Math.max(
    width / image.naturalWidth,
    height / image.naturalHeight,
  );
  const sourceWidth = width / scale;
  const sourceHeight = height / scale;
  const sourceX = (image.naturalWidth - sourceWidth) / 2;
  const sourceY = (image.naturalHeight - sourceHeight) / 2;

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    x,
    y,
    width,
    height,
  );
}

export async function renderPreviewToImage(frame, photos) {
  const dimensions = frameDimensions[frame?.id];
  const slots = frameSlots[frame?.id];

  if (!frame?.image || !dimensions || !slots || !photos?.length) {
    throw new Error("The selected frame or photos are unavailable.");
  }

  const [frameImage, ...photoImages] = await Promise.all([
    loadImage(frame.image),
    ...photos.map(loadImage),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = dimensions.width;
  canvas.height = dimensions.height;

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Could not create an image canvas.");

  photoImages.forEach((image, index) => {
    const slot = slots[index];
    if (slot) {
      drawCover(context, image, slot.left, slot.top, slot.width, slot.height);
    }
  });

  context.drawImage(frameImage, 0, 0, dimensions.width, dimensions.height);
  return canvas.toDataURL("image/png");
}
