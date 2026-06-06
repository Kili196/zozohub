"use client";

import { useEffect, useState } from "react";

const UNITS: Array<{
  key: "days" | "hours" | "minutes" | "seconds";
  label: string;
  bg: string;
  tilt: string;
}> = [
  { key: "days", label: "Days", bg: "bg-sun", tilt: "-rotate-3" },
  { key: "hours", label: "Hours", bg: "bg-coral", tilt: "rotate-2" },
  { key: "minutes", label: "Minutes", bg: "bg-sky-light", tilt: "-rotate-2" },
  { key: "seconds", label: "Seconds", bg: "bg-foam", tilt: "rotate-3" },
];

function pad(n: number) {
  return n.toString().padStart(2, "0");
}

export default function Countdown() {
  const countdownDate = new Date("2026-06-25T09:30:00").getTime();
  const [isActive, setIsActive] = useState(true);
  const [time, setTime] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    if (!isActive) return;

    const tick = () => {
      const distance = countdownDate - new Date().getTime();

      if (distance < 0) {
        setIsActive(false);
        return;
      }

      setTime({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [isActive]);

  const srText = `${time.days} days, ${time.hours} hours, ${time.minutes} minutes, ${time.seconds} seconds remaining`;

  return (
    <div className="w-full">
      <p className="sr-only" aria-live="polite">
        {srText}
      </p>

      <ul
        aria-hidden="true"
        className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-4 md:gap-8"
      >
        {UNITS.map((unit) => {
          const value = time[unit.key];
          return (
            <li
              key={unit.key}
              className={`group relative ${unit.tilt} transition-transform duration-300 hover:rotate-0 hover:scale-105`}
            >
              <div
                className={`comic-card ${unit.bg} relative overflow-hidden rounded-xl px-2 pt-3 pb-3 sm:rounded-2xl sm:px-5 sm:pt-7 sm:pb-5`}
              >
                <div className="absolute inset-x-0 top-0 h-1/2 bg-white/30 mix-blend-overlay" />
                <div className="halftone pointer-events-none absolute -right-3 -bottom-3 h-20 w-20 opacity-40" />

                <div
                  key={unit.key === "seconds" ? value : undefined}
                  className="relative flex justify-center"
                  style={{ animation: unit.key === "seconds" ? "pop 0.45s ease-out" : undefined }}
                >
                  <span className="font-mono text-4xl font-black leading-none tracking-tight text-foam sm:text-6xl md:text-7xl lg:text-8xl comic-stroke">
                    {pad(value)}
                  </span>
                </div>

                <div className="relative mt-2 flex justify-center sm:mt-4">
                  <span className="comic-card-sm inline-block rounded-full bg-ink px-2 py-0.5 font-display text-[10px] uppercase tracking-[0.15em] text-foam sm:px-3 sm:py-1 sm:text-sm sm:tracking-[0.2em]">
                    {unit.label}
                  </span>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
