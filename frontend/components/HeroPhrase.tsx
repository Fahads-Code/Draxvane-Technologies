"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
} from "react";

const rotatingPhrases = ["need.", "idea.", "launch.", "vision."];
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const ROLL_MS = 700;

/* Layout effects run before paint on the client, but this module is also
   evaluated during SSR — fall back to useEffect there. */
const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

type WordState = "active" | "leaving" | "idle";

/* Keeps the full stop from visually merging with the final letter under the
   headline's tight letter-spacing. */
function PhraseText({ phrase }: { phrase: string }) {
  return (
    <>
      {phrase.slice(0, -1)}
      <span style={{ marginLeft: "0.035em" }}>{phrase.slice(-1)}</span>
    </>
  );
}

function wordStyle(state: WordState): CSSProperties {
  return {
    position: "absolute",
    top: 0,
    left: 0,
    whiteSpace: "nowrap",
    pointerEvents: "none",
    opacity: state === "active" ? 1 : 0,
    transform:
      state === "active"
        ? "translate3d(0, 0, 0) scale(1)"
        : state === "leaving"
          ? "translate3d(0, -24px, 0) scale(0.96)"
          : "translate3d(0, 24px, 0) scale(0.96)",
    transition: `transform ${ROLL_MS}ms ${EASE}, opacity 500ms ease`,
    willChange: state === "idle" ? "auto" : "transform, opacity",
  };
}

const subscribeNothing = () => () => {};

export default function HeroPhrase() {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  /* Only the active phrase is rendered on the server. Hidden measuring copies
     and the other animation states are added after hydration so link scrapers
     never see every rotating word crammed into the headline. */
  const mounted = useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false,
  );
  const indexRef = useRef(0);
  const previousIndexRef = useRef(0);
  const visibleRef = useRef(true);
  const phraseRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<HTMLElement | null>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const widthsRef = useRef<number[]>([]);
  const readyRef = useRef(false);

  /* Measure the hidden copies once per font load / breakpoint instead of
     touching layout on every frame. */
  const measure = useCallback(() => {
    const nodes = measureRef.current?.children;
    if (!nodes?.length) return;
    widthsRef.current = Array.from(nodes, (node) =>
      (node as HTMLElement).getBoundingClientRect().width,
    );
  }, []);

  /* The box width changes instantly. Visually the line still eases into place
     because the parent line is translated by half the width difference — an
     identical result to a width transition, but composited by the GPU. */
  const setPhraseWidth = useCallback((index: number) => {
    const phrase = phraseRef.current;
    const widths = widthsRef.current;
    if (!phrase || !widths.length) return;
    phrase.style.width = `${widths[index] ?? widths[0]}px`;
  }, []);

  const resetLine = useCallback(() => {
    const line = lineRef.current;
    if (!line) return;
    line.style.transition = "none";
    line.style.transform = "";
  }, []);

  const rollLine = useCallback((delta: number) => {
    const line = lineRef.current;
    if (!line || !delta) return;
    line.style.transition = "none";
    line.style.transform = `translate3d(${delta / 2}px, 0, 0)`;
    // One forced read arms the transition; the animation itself is a pure
    // transform so it never triggers layout again.
    void line.offsetWidth;
    line.style.transition = `transform ${ROLL_MS}ms ${EASE}`;
    line.style.transform = "translate3d(0, 0, 0)";
  }, []);

  useIsomorphicLayoutEffect(() => {
    const phrase = phraseRef.current;
    if (!phrase) return;
    lineRef.current = phrase.parentElement as HTMLElement | null;

    measure();
    if (document.fonts?.status !== "loaded") {
      document.fonts?.ready.then(() => {
        measure();
        if (readyRef.current) setPhraseWidth(indexRef.current);
      });
    }

    /* Arm the motion only after the first paint. The first word keeps its
       natural width, so there is no first-load jump. */
    const frame = requestAnimationFrame(() => {
      readyRef.current = true;
    });

    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(() => {
        measure();
        if (readyRef.current) {
          resetLine();
          setPhraseWidth(indexRef.current);
        }
      });
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("resize", onResize);
      readyRef.current = false;
      phrase.style.removeProperty("width");
      resetLine();
      lineRef.current = null;
    };
  }, [measure, resetLine, setPhraseWidth, mounted]);

  useIsomorphicLayoutEffect(() => {
    if (!readyRef.current || phraseIndex === previousIndexRef.current) return;
    const previous = previousIndexRef.current;
    previousIndexRef.current = phraseIndex;

    const widths = widthsRef.current;
    if (!widths.length) return;

    const nextWidth = widths[phraseIndex] ?? widths[0];
    const previousWidth = widths[previous] ?? widths[0];
    setPhraseWidth(phraseIndex);
    rollLine(nextWidth - previousWidth);
  }, [phraseIndex, rollLine, setPhraseWidth]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    /* No word swaps while the hero is offscreen or the tab is hidden — nobody
       sees them, and the React re-renders used to cost real CPU on phones. */
    const hero = document.getElementById("home");
    let observer: IntersectionObserver | undefined;
    if (hero && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          visibleRef.current = entry.isIntersecting;
        },
        { threshold: 0 },
      );
      observer.observe(hero);
    }

    let changeTimer: ReturnType<typeof setTimeout>;
    let clearTimer: ReturnType<typeof setTimeout>;

    const scheduleChange = () => {
      changeTimer = setTimeout(() => {
        if (!visibleRef.current || document.hidden) {
          scheduleChange();
          return;
        }

        const next = (indexRef.current + 1) % rotatingPhrases.length;
        setLeavingIndex(indexRef.current);
        indexRef.current = next;
        setPhraseIndex(next);

        clearTimer = setTimeout(() => setLeavingIndex(null), ROLL_MS);
        scheduleChange();
      }, 3600);
    };

    scheduleChange();

    return () => {
      clearTimeout(changeTimer);
      clearTimeout(clearTimer);
      observer?.disconnect();
    };
  }, []);

  return (
    <span className="rotating-phrase" ref={phraseRef}>
      {/* In-flow word: visible on the server (so no-JS visitors and scrapers
          see a single clean phrase), then hidden once the animated copies
          take over after hydration. It still sets the box width. */}
      <span
        className={`headline-accent phrase-sizer${mounted ? " phrase-sizer-hidden" : ""}`}
        aria-hidden={mounted}
      >
        <PhraseText phrase={rotatingPhrases[phraseIndex]} />
      </span>

      {/* Hidden copies used only for measuring the target widths. They are
          added after hydration to keep the server HTML free of every phrase. */}
      <span className="phrase-measure" aria-hidden="true" ref={measureRef}>
        {mounted
          ? rotatingPhrases.map((phrase) => (
              <span key={phrase}>
                <PhraseText phrase={phrase} />
              </span>
            ))
          : null}
      </span>

      {rotatingPhrases.map((phrase, index) => {
        if (!mounted) return null;

        const state: WordState =
          index === phraseIndex
            ? "active"
            : index === leavingIndex
              ? "leaving"
              : "idle";

        return (
          <span
            key={phrase}
            className="headline-accent rotating-phrase-word"
            style={wordStyle(state)}
            aria-hidden={index !== phraseIndex}
          >
            <PhraseText phrase={phrase} />
          </span>
        );
      })}
    </span>
  );
}
