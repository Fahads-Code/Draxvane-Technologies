"use client";

import { useEffect } from "react";

/**
 * Pauses the project reel only when it leaves the viewport or the tab is
 * hidden. The loop itself is one composited CSS transform, so this only
 * toggles a class — no React re-renders or per-frame JavaScript.
 */
export default function MarqueeMotion() {
  useEffect(() => {
    const marquees = Array.from(
      document.querySelectorAll<HTMLElement>(".projects-marquee"),
    );
    if (!marquees.length) return;

    const syncPaused = (element: HTMLElement) => {
      const hidden = element.dataset.hidden === "true";
      const inView = element.dataset.inView !== "false";
      element.classList.toggle("is-paused", hidden || !inView);
    };

    const onVisibility = () => {
      marquees.forEach((element) => {
        element.dataset.hidden = String(document.hidden);
        syncPaused(element);
      });
    };

    document.addEventListener("visibilitychange", onVisibility);
    // The reel starts moving immediately; the observer only stops it later.
    onVisibility();

    if (!("IntersectionObserver" in window)) {
      return () => {
        document.removeEventListener("visibilitychange", onVisibility);
        marquees.forEach((element) => element.classList.remove("is-paused"));
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const element = entry.target as HTMLElement;
          element.dataset.inView = String(entry.isIntersecting);
          syncPaused(element);
        });
      },
      { rootMargin: "160px 0px", threshold: 0 },
    );

    marquees.forEach((element) => observer.observe(element));

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      observer.disconnect();
      marquees.forEach((element) => {
        delete element.dataset.inView;
        delete element.dataset.hidden;
        element.classList.remove("is-paused");
      });
    };
  }, []);

  return null;
}
