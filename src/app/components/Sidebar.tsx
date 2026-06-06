"use client";

import { useEffect, useState } from "react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        className="comic-card-sm fixed top-4 left-4 z-50 flex h-12 w-12 -rotate-3 items-center justify-center rounded-xl bg-foam transition-transform hover:scale-105 hover:rotate-0 active:scale-95 sm:top-6 sm:left-6 sm:h-14 sm:w-14"
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6 sm:h-7 sm:w-7"
          fill="none"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <line x1="4" y1="7" x2="20" y2="7" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      <div
        aria-hidden="true"
        onClick={() => setIsOpen(false)}
        className={`fixed inset-0 z-40 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        aria-hidden={!isOpen}
        aria-label="Sidebar"
        className={`fixed top-0 left-0 z-50 flex h-svh w-72 flex-col border-r-4 border-ink bg-foam shadow-[8px_0_0_var(--color-ink)] transition-transform duration-300 ease-out sm:w-80 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b-4 border-ink bg-sky-light px-4 py-4 sm:px-6">
          <span className="font-display text-xl text-ink sm:text-2xl">
            Menu
          </span>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close menu"
            className="comic-card-sm flex h-10 w-10 items-center justify-center rounded-lg bg-coral text-ink transition-transform hover:scale-105 hover:rotate-3 active:scale-95"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="#0A1F2E"
              strokeWidth="3"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>
        </div>
        <span className="p-4 sm:p-6 text-xl text-ink sm:text-2xl">
          Coming soon!
        </span>
        <div className="flex-1 overflow-y-auto p-4 sm:p-6" />
      </aside>
    </>
  );
}
