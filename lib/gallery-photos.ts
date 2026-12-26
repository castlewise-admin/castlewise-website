import { readdir, stat } from "node:fs/promises";
import path from "node:path";
import type { GalleryPhoto } from "@/lib/gallery-types";

const PHOTO_FILE = /\.(jpe?g|png|webp)$/i;

export async function listGalleryPhotos(
  folder: string,
  eventName: string,
): Promise<GalleryPhoto[]> {
  const dir = path.join(process.cwd(), "public", "gallery", folder);
  const files = (await readdir(dir)).filter((file) => PHOTO_FILE.test(file));

  files.sort((a, b) => {
    const na = Number.parseInt(a, 10);
    const nb = Number.parseInt(b, 10);
    if (Number.isFinite(na) && Number.isFinite(nb) && na !== nb) return na - nb;
    return a.localeCompare(b, undefined, { numeric: true });
  });

  return Promise.all(
    files.map(async (file, index) => {
      const { mtimeMs } = await stat(path.join(dir, file));
      return {
        src: `/gallery/${folder}/${file}?v=${Math.round(mtimeMs)}`,
        alt: `${eventName}, photo ${index + 1}`,
      };
    }),
  );
}
