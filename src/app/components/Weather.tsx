"use client";

import { useEffect, useMemo, useState } from "react";

const COUNTDOWN_END = new Date("2026-06-25T09:30:00").getTime();
const WEATHER_WINDOW_MS = 30 * 24 * 60 * 60 * 1000;

function computeProgress(now: number) {
  const remaining = COUNTDOWN_END - now;
  if (remaining <= 0) return 1;
  return Math.max(0, Math.min(1, 1 - remaining / WEATHER_WINDOW_MS));
}

type Drop = { left: string; delay: string; duration: string; height: string };

export default function Weather() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const tick = () => setProgress(computeProgress(Date.now()));
    tick();
    const id = setInterval(tick, 30 * 1000);
    return () => clearInterval(id);
  }, []);

  const drops = useMemo<Drop[]>(
    () =>
      Array.from({ length: 180 }).map((_, i) => ({
        left: `${(i * 137.508) % 100}%`,
        delay: `${(i * 0.071) % 1.6}s`,
        duration: `${0.6 + (i % 9) * 0.07}s`,
        height: `${22 + (i % 6) * 8}px`,
      })),
    [],
  );

  const stormAmount = 1 - progress;

  return (
    <>
      <style>{`
        @keyframes weather-rain {
          0% { transform: translate3d(0, -20vh, 0); opacity: 0; }
          8% { opacity: 1; }
          92% { opacity: 1; }
          100% { transform: translate3d(0, 120vh, 0); opacity: 0; }
        }
      `}</style>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[25] transition-opacity duration-1000"
        style={{
          opacity: stormAmount * 0.8,
          background:
            "linear-gradient(180deg, #2C4761 0%, #1B3247 45%, #0F2030 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-[5] h-[28rem] transition-opacity duration-1000"
        style={{
          opacity: stormAmount * 0.85,
          background:
            "linear-gradient(180deg, rgba(15, 25, 40, 0.95) 0%, rgba(30, 45, 65, 0.6) 55%, transparent 100%)",
        }}
      />

      {stormAmount > 0.01 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] overflow-hidden transition-opacity duration-700"
          style={{ opacity: stormAmount }}
        >
          {drops.map((d, i) => (
            <span
              key={i}
              className="absolute -top-20 rounded-full"
              style={{
                left: d.left,
                width: "3px",
                height: d.height,
                background:
                  "linear-gradient(180deg, transparent 0%, rgba(244, 251, 255, 0.9) 50%, #FFFFFF 100%)",
                animation: `weather-rain ${d.duration} linear ${d.delay} infinite`,
                willChange: "transform",
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}
