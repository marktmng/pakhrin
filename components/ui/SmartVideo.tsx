"use client";

import { useEffect, useRef, useState } from "react";

type SmartVideoProps = {
  src: string;
  className?: string;
  poster?: string;
  rootMargin?: string;
};

/**
 * Streams full-quality video on demand without blocking initial page load (LCP).
 * - Defers network fetch until the video is approaching the viewport.
 * - Pauses decoding/playback when scrolled off-screen or when the tab is hidden.
 * - Preserves 100% original video quality and seamless autoplay/loop behavior.
 */
export default function SmartVideo({
  src,
  className = "",
  poster,
  rootMargin = "300px 0px",
}: SmartVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Load video just before it enters the viewport
    const loadObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoad(true);
            loadObserver.disconnect();
            break;
          }
        }
      },
      { rootMargin }
    );

    loadObserver.observe(video);

    return () => {
      loadObserver.disconnect();
    };
  }, [rootMargin]);

  useEffect(() => {
    if (!shouldLoad) return;
    const video = videoRef.current;
    if (!video) return;

    let isVisible = false;

    const syncPlayback = () => {
      if (!video) return;
      if (isVisible && !document.hidden) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay may be blocked by browser power-saving mode; ignore safely
          });
        }
      } else if (!video.paused) {
        video.pause();
      }
    };

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          isVisible = entry.isIntersecting;
          syncPlayback();
        }
      },
      { threshold: 0.05 }
    );

    visibilityObserver.observe(video);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      poster={poster}
      autoPlay={shouldLoad}
      muted
      loop
      playsInline
      preload={shouldLoad ? "metadata" : "none"}
      className={className}
    />
  );
}
