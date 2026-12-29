"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Power, Volume2, VolumeX } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAppSelector } from "@/hooks/hooks";
import { getVisitorCounts } from "@/store/features/visitorSlice";
import { useSoundSettings } from "@/providers/sound-provider";
import { getAudioContext } from "@/hooks/use-sound";
import BackToTop from "./back-to-top";
import styles from "./receipt-machine.module.css";

const ReceiptContext = createContext({ active: false, start: () => {} });
export const useReceipt = () => useContext(ReceiptContext);

function Printer({ close }: { close: () => void }) {
  const { enabled, setEnabled } = useSoundSettings();
  const views = useAppSelector(getVisitorCounts)?.pageviews ?? 0;
  const soundLabel = enabled ? "Mute sounds" : "Enable sounds";

  return (
    <div className={styles.printer} role="group" aria-label="Receipt machine">
      <div className={styles.controls}>
        <div className={styles.keys}>
          <div>
            <button className={styles.key} aria-label={soundLabel} title={soundLabel}
              data-ignore-button="true" onClick={() => setEnabled(!enabled)}>
              {enabled ? <Volume2 /> : <VolumeX />}
            </button>
            Sound
          </div>
          <div>
            <ThemeToggle className={styles.key} />
            Theme
          </div>
          <div>
            <button className={styles.key} aria-label="Close receipt machine" title="Exit (Esc)" onClick={close}>
              <Power />
            </button>
            Exit
          </div>
        </div>
        <div className={styles.meter}>
          <div className={styles.counter} aria-label={views + " views"} role="img">
            {String(views).padStart(5, "0").split("").map((digit, i) => (
              <span key={i}>{digit}</span>
            ))}
          </div>
          Views
        </div>
      </div>
    </div>
  );
}

export default function ReceiptMachine({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(false);
  const feed = useRef<HTMLDivElement>(null);
  const scroll = useRef({ y: 0, distance: 0 });
  const printTick = useRef<Promise<AudioBuffer | null> | null>(null);
  const output = useRef<GainNode | null>(null);
  const { enabled, volume } = useSoundSettings();

  useEffect(() => {
    if (!enabled || printTick.current) return;
    const context = getAudioContext();
    if (!context) return;
    printTick.current = fetch("/sounds/tick-off.wav")
      .then(response => response.arrayBuffer())
      .then(bytes => context.decodeAudioData(bytes))
      .catch(() => null);
  }, [enabled]);

  useEffect(() => {
    if (!active || !enabled) return;
    const context = getAudioContext();
    if (!context) return;
    const gain = context.createGain();
    gain.connect(context.destination);
    output.current = gain;
    return () => {
      gain.disconnect();
      output.current = null;
    };
  }, [active, enabled]);

  function start() {
    if (enabled) void getAudioContext()?.resume().catch(() => {});
    setActive(true);
  }

  async function playTicks(delays: number[]) {
    const gain = output.current;
    if (!gain) return;
    const buffer = await printTick.current;
    if (!buffer || output.current !== gain) return;

    const context = gain.context;
    gain.gain.value = volume;
    const now = context.currentTime;
    for (const ms of delays) {
      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(gain);
      source.start(now + ms / 1000);
    }
  }

  useEffect(() => {
    if (!active) return;
    const previousY = window.scrollY;
    const region = feed.current!;
    region.scrollTop = 0;
    scroll.current = { y: 0, distance: 0 };
    region.focus({ preventScroll: true });
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && !event.defaultPrevented && !document.querySelector('[role="dialog"]')) {
        setActive(false);
      }
    }
    window.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("keydown", escape);
      window.scrollTo(0, previousY);
      region.querySelector<HTMLButtonElement>('[aria-label="Open receipt machine"]')?.focus({ preventScroll: true });
    };
  }, [active]);

  return (
    <ReceiptContext.Provider value={{ active, start }}>
      <div className={active ? styles.stage : undefined}
        onWheel={active ? event => {
          if (!event.ctrlKey && feed.current && !feed.current.contains(event.target as Node)) {
            feed.current.scrollTop += event.deltaY * (event.deltaMode === 1 ? 16 : 1);
          }
        } : undefined}>
        {active && <Printer close={() => setActive(false)} />}
        <div ref={feed} className={active ? styles.feed : undefined}
          role={active ? "region" : undefined}
          aria-label={active ? "Scroll portfolio receipt" : undefined}
          tabIndex={active ? 0 : undefined}
          onScroll={active ? event => {
            const y = event.currentTarget.scrollTop;
            const movement = scroll.current;
            movement.distance += Math.abs(y - movement.y);
            movement.y = y;
            if (movement.distance >= 48) {
              movement.distance %= 48;
              void playTicks([0]);
            }
          } : undefined}>
          <div className={active ? styles.paper : undefined}
            onAnimationStart={active ? event => {
              if (event.target !== event.currentTarget) return;
              // Match the slow leading edge, faster feed, and final roller clicks.
              void playTicks([
                0, 155, 310, 460, 600, 735, 860, 975, 1080, 1175, 1260, 1335,
                1405, 1470, 1530, 1590, 1650, 1710, 1770, 1830, 1890, 1950,
                2015, 2085, 2160, 2245, 2340, 2450, 2575, 2720, 2890, 3090,
                3300, 3480, 3560,
              ]);
            } : undefined}>
            {children}
          </div>
        </div>
      </div>
      {!active && <BackToTop />}
    </ReceiptContext.Provider>
  );
}
