"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useGSAP } from "@gsap/react";
import type { GalleryPhoto } from "@/lib/gallery-types";
import "./GalleryContent.css";

gsap.registerPlugin(Draggable, InertiaPlugin, useGSAP);

export function GalleryContent({
  name,
  photos,
}: {
  name: string;
  photos: GalleryPhoto[];
}) {
  return (
    <main className="cw-gallery pb-16">
      <header className="cw-page-hero cw-page-hero--center">
        <div className="wrap">
          <span className="cw-eyebrow">Gallery</span>
          <h1>
            Moments from our <span style={{ color: "var(--cw-cyan)" }}>events.</span>
          </h1>
          <p className="cw-page-lead">{name}. Drag to see the photos.</p>
        </div>
      </header>
      {photos.length > 0 ? (
        <Carousel photos={photos} />
      ) : (
        <p className="wrap text-center">Photos from this summit will appear here.</p>
      )}
    </main>
  );
}

function Carousel({ photos }: { photos: GalleryPhoto[] }) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const dragRef = useRef<Draggable | null>(null);
  const current = useRef(0);
  const [index, setIndex] = useState(0);
  const count = photos.length;
  const looped = count > 1;
  const src = (i: number) => photos[i].src;
  const alt = (i: number) => photos[i].alt;
  const slideAt = (logical: number) => (looped ? logical + 1 : logical);
  const slides = looped
    ? [
        { photo: photos[count - 1], real: count - 1, clone: true },
        ...photos.map((photo, real) => ({ photo, real, clone: false })),
        { photo: photos[0], real: 0, clone: true },
      ]
    : photos.map((photo, real) => ({ photo, real, clone: false }));

  // x position that centres each slide
  const points = () => {
    const t = track.current!;
    return Array.from(t.children as HTMLCollectionOf<HTMLElement>,
      (s) => (t.parentElement!.clientWidth - s.offsetWidth) / 2 - s.offsetLeft);
  };
  const select = (i: number) => {
    current.current = i;
    setIndex(i);
  };
  const wrap = (i: number) => ((i % count) + count) % count;

  const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Size and fade follow each photo's distance from the centre, on every frame
  const paint = () => {
    const t = track.current!;
    const p = points();
    if (p.length < 2) return;
    const x = Number(gsap.getProperty(t, "x"));
    const step = Math.abs(p[1] - p[0]);
    Array.from(t.children).forEach((slide, k) => {
      const d = gsap.utils.clamp(-1, 1, (x - p[k]) / step);
      gsap.set(slide, {
        scale: still() ? 1 : 1 - 0.06 * Math.abs(d), opacity: 1 - 0.45 * Math.abs(d),
      });
    });
  };
  // After a loop, snap from the cloned end slide back onto the matching real slide.
  const normalize = () => {
    if (!looped || !track.current) return;
    const p = points();
    const x = Number(gsap.getProperty(track.current, "x"));
    if (Math.abs(x - p[0]) < 2) gsap.set(track.current, { x: p[count] });
    else if (Math.abs(x - p[count + 1]) < 2) gsap.set(track.current, { x: p[1] });
    dragRef.current?.update();
    paint();
  };

  const { contextSafe } = useGSAP(() => {
    const t = track.current!;
    const bounds = () => {
      const p = points();
      return { minX: p[p.length - 1], maxX: p[0] };
    };
    const settle = function (this: Draggable) {
      const p = points();
      const x = this.x;
      const nearest = p.reduce((best, v, i) => (Math.abs(v - x) < Math.abs(p[best] - x) ? i : best), 0);
      if (looped && nearest === 0) {
        select(count - 1);
        gsap.set(t, { x: p[count] });
      } else if (looped && nearest === count + 1) {
        select(0);
        gsap.set(t, { x: p[1] });
      } else {
        select(looped ? nearest - 1 : nearest);
      }
      this.update();
      paint();
    };
    gsap.set(t, { x: points()[slideAt(0)] });
    paint();
    const [drag] = Draggable.create(t, {
      type: "x",
      inertia: true,
      minDuration: 0.3,
      maxDuration: 0.8,
      edgeResistance: 0.8,
      bounds: bounds(),
      dragClickables: true,
      zIndexBoost: false,
      allowNativeTouchScrolling: true,
      onPress: () => {
        gsap.killTweensOf(t);
        normalize();
      },
      onDrag: paint,
      onThrowUpdate: paint,
      snap: { x: (v: number) => gsap.utils.snap(points(), v) },
      onDragEnd: settle,
      onThrowComplete: settle,
    });
    dragRef.current = drag;
    const resize = new ResizeObserver(() => {
      gsap.set(t, { x: points()[slideAt(current.current)] });
      drag.applyBounds(bounds());
      drag.update();
      paint();
    });
    resize.observe(t.parentElement!);
    return () => {
      drag.kill();
      dragRef.current = null;
      resize.disconnect();
    };
  }, { scope: root });

  const go = contextSafe((i: number) => {
    const from = current.current;
    const next = wrap(i);
    const p = points();
    normalize();
    select(next);

    const slideTo = (x: number, done?: () => void) => {
      gsap.to(track.current, {
        x,
        duration: still() ? 0 : 0.5,
        ease: "power3.out",
        overwrite: true,
        onUpdate: paint,
        onComplete: () => {
          done?.();
          paint();
        },
      });
    };

    if (looped && from === count - 1 && next === 0) {
      slideTo(p[count + 1], () => {
        gsap.set(track.current, { x: points()[1] });
        dragRef.current?.update();
      });
      return;
    }
    if (looped && from === 0 && next === count - 1) {
      slideTo(p[0], () => {
        gsap.set(track.current, { x: points()[count] });
        dragRef.current?.update();
      });
      return;
    }
    slideTo(p[slideAt(next)]);
  });

  const arrows = (
    <div className="cw-gallery-controls">
      <button type="button" onClick={() => go(index - 1)}>Previous</button>
      <span aria-live="polite" className="tabular-nums">{index + 1} of {count}</span>
      <button type="button" onClick={() => go(index + 1)}>Next</button>
    </div>
  );

  return (
    <div ref={root} className="motion-safe:animate-[fade_300ms_var(--ease-out)]">
      <style>{"@keyframes fade{from{opacity:0}}"}</style>
      {/* clip, not hidden: focusing an off-screen slide must not scroll this box */}
      <div className="cw-gallery-stage">
        <div ref={track} className="relative flex w-max cursor-grab gap-3 active:cursor-grabbing md:gap-4">
          {slides.map((slide, i) => (
            <button key={slide.clone ? `clone-${slide.real}-${i}` : slide.photo.src} type="button"
              tabIndex={slide.clone ? -1 : 0}
              aria-hidden={slide.clone || undefined}
              onFocus={(e) => e.target.matches(":focus-visible") && go(slide.real)}
              onClick={() => { go(slide.real); dialog.current?.showModal(); }}
              className="cw-gallery-slide relative aspect-[3/2] w-[86vw] max-w-[900px] shrink-0 overflow-hidden rounded-3xl bg-[var(--cw-subtle)] shadow-lg md:w-[82vw]">
              <Image src={slide.photo.src} alt={slide.clone ? "" : alt(slide.real)} fill draggable={false}
                loading={Math.abs(slide.real - index) <= 2 || slide.real === 0 || slide.real === count - 1 ? "eager" : "lazy"}
                sizes="(min-width: 1100px) 900px, 86vw" className="object-cover" />
            </button>
          ))}
        </div>
      </div>
      {arrows}
      <div className="cw-gallery-thumbs">
        {photos.map((photo, i) => (
          <button key={photo.src} type="button" onClick={() => go(i)} aria-label={`Show photo ${i + 1}`}
            className={`relative aspect-square overflow-hidden rounded-xl transition ${i === index ? "ring-2 ring-[var(--cw-cyan)] ring-offset-2" : "opacity-40 hover:opacity-100"}`}>
            <Image src={photo.src} alt="" fill sizes="(max-width: 767px) 22vw, 120px" className="object-cover" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} aria-label={alt(index)} data-lenis-prevent
        onKeyDown={(e) => { if (e.key === "ArrowLeft") go(index - 1); if (e.key === "ArrowRight") go(index + 1); }}
        className="cw-gallery-dialog rounded-xl bg-black p-3 text-white backdrop:bg-black/90 transition-opacity duration-200 ease-[var(--ease-out)] starting:open:opacity-0">
        <div className="cw-gallery-dialog-frame">
          <Image src={src(index)} alt={alt(index)} fill sizes="94vw" className="object-contain" />
        </div>
        {arrows}
        <button type="button" onClick={() => dialog.current?.close()} className="mx-auto block min-h-11 underline">Close</button>
      </dialog>
    </div>
  );
}
