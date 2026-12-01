/**
 * Smart Photo Fitting Algorithm
 * Automatically crops and positions photos to fit perfectly in slots
 */

export function calculateSmartFit(imageWidth, imageHeight, slotWidth, slotHeight) {
  const imageAspect = imageWidth / imageHeight;
  const slotAspect = slotWidth / slotHeight;

  let cropWidth, cropHeight, offsetX, offsetY;

  if (imageAspect > slotAspect) {
    // Image is wider: crop width
    cropHeight = imageHeight;
    cropWidth = imageHeight * slotAspect;
    offsetX = (imageWidth - cropWidth) / 2;
    offsetY = 0;
  } else {
    // Image is taller: crop height
    cropWidth = imageWidth;
    cropHeight = imageWidth / slotAspect;
    offsetX = 0;
    offsetY = (imageHeight - cropHeight) / 2;
  }

  return {
    cropX: offsetX,
    cropY: offsetY,
    cropWidth,
    cropHeight,
    scale: 1,
    rotation: 0,
  };
}

export function renderPhotoToCanvas(
  canvas,
  imageSource,
  slotWidth,
  slotHeight,
  fitData = {},
) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const img = new Image();
  img.onload = () => {
    const fit =
      fitData && Object.keys(fitData).length > 0
        ? fitData
        : calculateSmartFit(img.width, img.height, slotWidth, slotHeight);

    ctx.save();
    ctx.translate(slotWidth / 2, slotHeight / 2);
    ctx.rotate((fit.rotation || 0) * (Math.PI / 180));
    ctx.scale(fit.scale || 1, fit.scale || 1);

    ctx.drawImage(
      img,
      fit.cropX || 0,
      fit.cropY || 0,
      fit.cropWidth || slotWidth,
      fit.cropHeight || slotHeight,
      -slotWidth / 2,
      -slotHeight / 2,
      slotWidth,
      slotHeight,
    );

    ctx.restore();
  };

  img.src = imageSource;
}
