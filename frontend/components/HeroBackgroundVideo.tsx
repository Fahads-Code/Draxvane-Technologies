"use client";

import { useEffect, useRef, useState } from "react";

const VIDEOS = [
  "/videos/hero-1.mp4",
  "/videos/hero-2.mp4",
  "/videos/hero-3.mp4",
  "/videos/hero-4.mp4",
];

const CROSSFADE_SECONDS = 1.2;

export default function HeroBackgroundVideo() {
  const [activeSlot, setActiveSlot] = useState<0 | 1>(0);
  const [slotSources, setSlotSources] = useState<[string, string]>([
    VIDEOS[0],
    VIDEOS[1] ?? VIDEOS[0],
  ]);
  const nextIndexRef = useRef(VIDEOS.length > 1 ? 1 : 0);
  const fadingRef = useRef(false);
  const slot0Ref = useRef<HTMLVideoElement | null>(null);
  const slot1Ref = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const active = activeSlot === 0 ? slot0Ref.current : slot1Ref.current;
    if (!active) return;
    const playPromise = active.play();
    if (playPromise) playPromise.catch(() => {});
  }, [activeSlot, slotSources]);

  const advance = (fromSlot: 0 | 1) => {
    if (fadingRef.current || VIDEOS.length < 2) return;
    fadingRef.current = true;

    const incomingSlot: 0 | 1 = fromSlot === 0 ? 1 : 0;
    const nextSrc = VIDEOS[nextIndexRef.current];

    setSlotSources((prev) => {
      const next: [string, string] = [...prev] as [string, string];
      next[incomingSlot] = nextSrc;
      return next;
    });

    // Play incoming after React commits the new src.
    window.requestAnimationFrame(() => {
      const incoming = incomingSlot === 0 ? slot0Ref.current : slot1Ref.current;
      if (incoming) {
        incoming.load();
        incoming.currentTime = 0;
        const playPromise = incoming.play();
        if (playPromise) playPromise.catch(() => {});
      }
      setActiveSlot(incomingSlot);
    });

    nextIndexRef.current = (nextIndexRef.current + 1) % VIDEOS.length;

    window.setTimeout(() => {
      fadingRef.current = false;
      const outgoing = fromSlot === 0 ? slot0Ref.current : slot1Ref.current;
      if (outgoing) {
        outgoing.pause();
        outgoing.currentTime = 0;
      }
    }, CROSSFADE_SECONDS * 1000 + 200);
  };

  const handleTimeUpdate = (slot: 0 | 1) => {
    if (slot !== activeSlot) return;
    const video = slot === 0 ? slot0Ref.current : slot1Ref.current;
    if (!video || !Number.isFinite(video.duration) || video.duration === 0) return;
    if (video.duration - video.currentTime <= CROSSFADE_SECONDS) {
      advance(slot);
    }
  };

  return (
    <div className="hero-bg-video-wrap" aria-hidden="true">
      <video
        ref={slot0Ref}
        className={`hero-bg-video${activeSlot === 0 ? " is-active" : ""}`}
        autoPlay
        muted
        playsInline
        preload="auto"
        poster="/images/hero-vip.webp"
        src={slotSources[0]}
        onTimeUpdate={() => handleTimeUpdate(0)}
        onEnded={() => advance(0)}
      />
      <video
        ref={slot1Ref}
        className={`hero-bg-video${activeSlot === 1 ? " is-active" : ""}`}
        muted
        playsInline
        preload="auto"
        src={slotSources[1]}
        onTimeUpdate={() => handleTimeUpdate(1)}
        onEnded={() => advance(1)}
      />
    </div>
  );
}
