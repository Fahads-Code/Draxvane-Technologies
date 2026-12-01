"use client";

import { useEffect } from "react";

/**
 * On phones the reel is a manual, snap-aligned carousel. Wrapping the scroll
 * position by exactly one identical card group means it never reaches an end:
 * swiping forward (or back) keeps showing the next project indefinitely.
 * The desktop marquee is untouched.
 */
export default function ReelLoop() {
  useEffect(() => {
    const marquee = document.querySelector<HTMLElement>(".projects-marquee");
    const loopGroup = marquee?.querySelector<HTMLElement>(
      ".projects-marquee-group-loop",
    );
    if (!marquee || !loopGroup) return;

    const mobile = window.matchMedia("(max-width: 700px)");
    let groupWidth = 0;
    let maxScroll = 0;
    let active = false;
    let frame = 0;

    /* All layout reads happen here — on mount, on resize and on breakpoint
       changes. The scroll handler only uses these cached values. */
    const measure = () => {
      groupWidth = loopGroup.getBoundingClientRect().width;
      maxScroll = marquee.scrollWidth - marquee.clientWidth;
    };

    const onScroll = () => {
      if (!active || !mobile.matches || !groupWidth || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const left = marquee.scrollLeft;
        if (left >= maxScroll - 1) {
          marquee.scrollLeft = left - groupWidth;
        } else if (left <= 1) {
          marquee.scrollLeft = left + groupWidth;
        }
      });
    };

    const sync = () => {
      measure();
      if (mobile.matches && groupWidth) {
        if (!active) {
          active = true;
          // Begin in the mirrored group so there is room to scroll both ways.
          marquee.scrollLeft = groupWidth;
        }
      } else if (active) {
        active = false;
        marquee.scrollLeft = 0;
      }
    };

    marquee.addEventListener("scroll", onScroll, { passive: true });
    mobile.addEventListener("change", sync);
    const observer =
      "ResizeObserver" in window ? new ResizeObserver(measure) : null;
    observer?.observe(loopGroup);
    observer?.observe(marquee);
    sync();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      marquee.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", sync);
      observer?.disconnect();
      if (active) marquee.scrollLeft = 0;
    };
  }, []);

  return null;
}
