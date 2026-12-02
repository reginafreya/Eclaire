const slots1 = [
  { top: 43, left: 225, width: 218, height: 230 },
];

const slots3 = [
  { top: 75, left: 60, width: 480, height: 429 },
  { top: 580, left: 60, width: 480, height: 429 },
  { top: 1083, left: 60, width: 480, height: 429 },
];

const slots4 = [
  { top: 88, left: 211, width: 119, height: 81 },
  { top: 88, left: 340, width: 118, height: 81 },
  { top: 179, left: 211, width: 119, height: 82 },
  { top: 179, left: 340, width: 118, height: 82 },
];

const slots6 = [
  { top: 43, left: 203, width: 120, height: 82 },
  { top: 43, left: 333, width: 119, height: 82 },
  { top: 132, left: 203, width: 120, height: 84 },
  { top: 132, left: 333, width: 119, height: 84 },
  { top: 226, left: 203, width: 120, height: 83 },
  { top: 226, left: 333, width: 119, height: 83 },
];

const numberedThreePhotoFrameIds = Object.keys(
  import.meta.glob("../assets/frames/*.png"),
)
  .map((path) => path.split("/").pop().replace(/\.png$/i, ""))
  .filter((id) => /^\d+$/.test(id));

export const frameDimensions = {
  ...Object.fromEntries(
    numberedThreePhotoFrameIds.map((id) => [
      id,
      { width: 600, height: 1800 },
    ]),
  ),
  "1-template": { width: 666, height: 375 },
  "3-glossy-memory": { width: 600, height: 1800 },
  "3-jeong-jaehyun": { width: 600, height: 1800 },
  "3-kim-mingyu": { width: 600, height: 1800 },
  "3-park-sunghoon": { width: 600, height: 1800 },
  "3-smilly-moment": { width: 600, height: 1800 },
  "3-sparkling-pastel": { width: 600, height: 1800 },
  "4-template": { width: 666, height: 375 },
  "6-template": { width: 666, height: 375 },
};

export const frameSlots = {
  ...Object.fromEntries(numberedThreePhotoFrameIds.map((id) => [id, slots3])),
  "1-template": slots1,
  "3-glossy-memory": slots3,
  "3-jeong-jaehyun": slots3,
  "3-kim-mingyu": slots3,
  "3-park-sunghoon": slots3,
  "3-smilly-moment": slots3,
  "3-sparkling-pastel": slots3,
  "4-template": slots4,
  "6-template": slots6,
};
