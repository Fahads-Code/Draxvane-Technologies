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
    let active = false;

    const measure = () => {
      groupWidth = loopGroup.getBoundingClientRect().width;
    };

    const onScroll = () => {
      if (!active || !mobile.matches || !groupWidth) return;
      const max = marquee.scrollWidth - marquee.clientWidth;

      if (marquee.scrollLeft >= max - 1) {
        marquee.scrollLeft -= groupWidth;
      } else if (marquee.scrollLeft <= 1) {
        marquee.scrollLeft += groupWidth;
      }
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
    sync();

    return () => {
      marquee.removeEventListener("scroll", onScroll);
      mobile.removeEventListener("change", sync);
      observer?.disconnect();
      if (active) marquee.scrollLeft = 0;
    };
  }, []);

  return null;
}
