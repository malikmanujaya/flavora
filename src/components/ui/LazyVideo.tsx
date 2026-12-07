"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  src: string;
  poster: string;
  className?: string;
  /** Load immediately instead of waiting for the element to near the viewport. */
  eager?: boolean;
  label?: string;
};

/**
 * Muted, looping background-style video.
 * - Only fetches the file once it is close to the viewport.
 * - Pauses when scrolled away so off-screen clips don't burn battery.
 * - Respects prefers-reduced-motion by showing the poster frame only.
 */
export default function LazyVideo({ src, poster, className = "", eager = false, label }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(eager);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          if (!reduced) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      src={load && !reduced ? src : undefined}
      muted
      loop
      playsInline
      autoPlay={!reduced}
      preload={eager ? "auto" : "none"}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
