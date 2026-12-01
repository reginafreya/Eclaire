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

  const [layout] = filename.split("-");

  if (!frames[layout]) return;

  frames[layout].push({
    id: filename,
    image,
    title: frameNames[filename]?.title ?? filename,
    subtitle: frameNames[filename]?.subtitle ?? "",
  });
});

Object.values(frames).forEach((list) =>
  list.sort((a, b) => a.title.localeCompare(b.title))
);

console.log(frames);