import { frameNames } from "./frameNames";

const modules = import.meta.glob(
  "../assets/frames/*.{png,jpg,jpeg,webp}",
  {
    eager: true,
    import: "default",
  }
);

export const frames = {
  "1": [],
  "3": [],
  "4": [],
  "6": [],
};

Object.entries(modules).forEach(([path, image]) => {
  const filename = path
    .split("/")
    .pop()
    .replace(/\.(png|jpg|jpeg|webp)$/i, "");

  const isThreePhotoFrame = /^\d+$/.test(filename);
  const layout = isThreePhotoFrame ? "3" : filename.split("-")[0];

  if (!frames[layout]) return;

  frames[layout].push({
    id: filename,
    layout,
    image,
    title:
      frameNames[filename]?.title ??
      (isThreePhotoFrame ? `Frame ${filename}` : filename),
    subtitle: frameNames[filename]?.subtitle ?? (isThreePhotoFrame ? "3 Photos" : ""),
  });
});

Object.values(frames).forEach((list) =>
  list.sort((a, b) => a.title.localeCompare(b.title))
);

console.log(frames);