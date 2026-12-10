"use client";

import { useRef, useState } from "react";

function SoundIcon({ muted }: { muted: boolean }) {
  if (muted) {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
        <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" stroke="currentColor" strokeWidth="1.6" />
        <path d="m15 9 4 6M19 9l-4 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d="M4 9v6h3.2L11 19V5L7.2 9H4Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M15 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function AgencyVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      void video.play();
    }
    setMuted(nextMuted);
  };

  return (
    <section className="agency-video-section section-shell" id="agency-video">
      <div className="agency-video-layout">
        <div className="agency-video-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" /> Inside Draxvane
          </div>
          <h2>
            One team. <span>Real work.</span>
          </h2>
          <p>
            A quick look at the energy, craft, and people behind Draxvane
            Technologies.
          </p>
          <button
            type="button"
            className="agency-video-sound"
            onClick={toggleSound}
            aria-pressed={!muted}
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            <SoundIcon muted={muted} />
            <span>{muted ? "Sound on" : "Sound off"}</span>
          </button>
        </div>

        <div className="agency-video-frame">
          <video
            ref={videoRef}
            className="agency-video"
            autoPlay
            muted={muted}
            loop
            playsInline
            preload="metadata"
            aria-label="Draxvane Technologies agency intro video"
          >
            <source src="/videos/Draxvane%20Agency%20Intro%20with%20Music.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
