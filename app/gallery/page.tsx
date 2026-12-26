import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { GalleryContent } from "@/components/features/GalleryContent";
import { listGalleryPhotos } from "@/lib/gallery-photos";

const EVENT = {
  id: "summit-2026",
  name: "Digital Transformation Summit, 13 Dec 2026",
};

export const metadata: Metadata = {
 title: "Gallery — Castlewise",
  description:
    "Posters and photos from Castlewise redevelopment expos and summits for housing societies and developers in Pune.",
};

async function Gallery() {
  // Read the folder on each request so replaced photos show up immediately.
  await connection();
  const photos = await listGalleryPhotos(EVENT.id, EVENT.name);
  return <GalleryContent name={EVENT.name} photos={photos} />;
}

export default function GalleryPage() {
  return (
    <Suspense>
      <Gallery />
    </Suspense>
  );
}
