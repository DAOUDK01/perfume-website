"use client";

import { useEffect, useRef, useState } from "react";

const BASE = "https://res.cloudinary.com/djb0ekljm/video/upload";
const PUBLIC_ID = "v1795974362/IMG_1335_ia9qit";

// The original upload is a 63 MB HEVC .mov that Chrome/Firefox can't play.
// Cloudinary converts it on the fly to a ~3 MB H.264 MP4 that plays everywhere.
const MP4_SRC = `${BASE}/f_mp4,vc_h264,q_auto/${PUBLIC_ID}.mp4`;
const MOV_SRC = `${BASE}/${PUBLIC_ID}.mov`;
const POSTER_SRC = `${BASE}/so_0,q_auto,w_900/${PUBLIC_ID}.jpg`;

/**
 * Muted, looping brand video with a "Sound on" toggle.
 * `className` sets the frame shape, e.g. "aspect-[4/5] rounded-2xl".
 */
export default function BrandVideo({
  className = "aspect-[9/16] rounded-[2rem]",
}: {
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // Muted inline video is allowed to autoplay; nudge it in case the
  // browser didn't start it on its own.
  useEffect(() => {
    videoRef.current?.play().catch(() => {
      // Autoplay blocked: tapping "Sound on" starts playback.
    });
  }, []);

  function toggleSound() {
    const video = videoRef.current;
    if (!video) return;
    const next = !muted;
    video.muted = next;
    setMuted(next);
    if (!next) video.play().catch(() => {});
  }

  return (
    <div
      className={`sr-clip relative overflow-hidden bg-soft ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        poster={POSTER_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="e'eora brand video"
      >
        <source src={MP4_SRC} type="video/mp4" />
        <source src={MOV_SRC} type="video/quicktime" />
      </video>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/30 to-transparent" />
      <button
        type="button"
        onClick={toggleSound}
        aria-pressed={!muted}
        className="glass-chip press absolute bottom-4 right-4 z-10 inline-flex h-10 items-center gap-2 rounded-full px-4 text-[11px] uppercase tracking-[0.16em] text-foreground"
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${muted ? "bg-foreground/40" : "bg-foreground"}`}
        />
        {muted ? "Sound on" : "Sound off"}
      </button>
    </div>
  );
}
