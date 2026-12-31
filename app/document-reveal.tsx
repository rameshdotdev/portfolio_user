"use client";

import { useEffect, useState } from "react";
import styles from "./document-reveal.module.css";

export default function DocumentReveal() {
  const [phase, setPhase] = useState<"waiting" | "opening" | "finished">("waiting");

  useEffect(() => {
    if (phase !== "waiting") return;

    let cancelled = false;
    let ready = false;
    let elapsed = false;
    const open = () => setPhase("opening");
    const loaded = async () => {
      await document.fonts.ready;
      if (cancelled) return;
      ready = true;
      if (elapsed) open();
    };

    const minimum = window.setTimeout(() => {
      elapsed = true;
      if (ready) open();
    }, 1200);
    const fallback = window.setTimeout(open, 6000);
    if (document.readyState === "complete") void loaded();
    else window.addEventListener("load", loaded);

    return () => {
      cancelled = true;
      window.removeEventListener("load", loaded);
      window.clearTimeout(minimum);
      window.clearTimeout(fallback);
    };
  }, [phase]);

  if (phase === "finished") return null;

  return (
    <svg
      aria-hidden="true"
      className={styles.overlay}
      data-phase={phase}
      width="100%"
      height="100%"
    >
      <defs>
        <mask id="document-reveal">
          <rect width="100%" height="100%" fill="white" />
          <circle cx="50%" cy="50%" r="0" fill="black" className={styles.cutout} />
        </mask>
      </defs>
      <rect width="100%" height="100%" fill="var(--background)" mask="url(#document-reveal)" />
      <circle
        cx="50%"
        cy="50%"
        r="0"
        fill="var(--foreground)"
        className={styles.dot}
        onAnimationEnd={() => {
          if (phase === "opening") setPhase("finished");
        }}
      />
    </svg>
  );
}
