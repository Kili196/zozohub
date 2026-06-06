import Countdown from "./components/Countdown";
import Weather from "./components/Weather";

export default function Home() {
  return (
    <main className="relative flex min-h-svh flex-1 flex-col items-center justify-center overflow-hidden px-3 py-8 sm:px-8 sm:py-12">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        style={{
          background:
            "linear-gradient(180deg, #A6E0F5 0%, #5BC0EB 38%, #2A8FBF 72%, #0F3D5C 100%)",
        }}
      />

      <div
        aria-hidden="true"
        className="halftone pointer-events-none absolute inset-x-0 top-0 -z-20 h-72 opacity-25"
        style={{
          maskImage: "linear-gradient(180deg, black, transparent)",
          WebkitMaskImage: "linear-gradient(180deg, black, transparent)",
        }}
      />

      <Sun />
      <Clouds />
      <Weather />
      <Bubbles />

      <section className="relative z-10 flex w-full max-w-5xl flex-col items-center gap-6 text-center sm:gap-12 md:gap-14">
        <Title />

        <p className="comic-card-sm relative inline-block max-w-md -rotate-1 rounded-full bg-foam px-4 py-1.5 font-display text-xs font-semibold tracking-wide text-ink sm:px-5 sm:py-2 sm:text-base">
          Meeting on June 25, 2026
        </p>

        <div className="relative w-full">
          <Countdown />
        </div>
      </section>

      <Whale />
      <Waves />
    </main>
  );
}

function Title() {
  return (
    <h1 className="relative font-display text-5xl leading-none tracking-tight text-sun sm:text-7xl md:text-8xl lg:text-9xl">
      <span className="inline-block -rotate-2 comic-stroke">Zozohub</span>
    </h1>
  );
}

function Sun() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-10 -right-10 -z-10 h-40 w-40 sm:-top-16 sm:-right-16 sm:h-72 sm:w-72 md:-top-20 md:-right-20 md:h-96 md:w-96"
    >
      <div
        className="absolute inset-0"
        style={{ animation: "sun-rays 24s linear infinite" }}
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <g fill="#FFD93D" stroke="#0A1F2E" strokeWidth="3">
            {Array.from({ length: 12 }).map((_, i) => (
              <polygon
                key={i}
                points="100,10 108,60 92,60"
                transform={`rotate(${i * 30} 100 100)`}
              />
            ))}
          </g>
        </svg>
      </div>
      <div className="absolute inset-10 rounded-full border-[5px] border-ink bg-sun">
        <div className="halftone absolute inset-3 rounded-full opacity-25" />
      </div>
    </div>
  );
}

function Clouds() {
  const cloudPath =
    "M20 40 Q20 20 40 22 Q45 8 65 14 Q80 4 95 18 Q120 12 122 30 Q140 28 138 42 Q120 50 90 46 Q60 52 30 48 Z";
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10"
    >
      <svg
        viewBox="0 0 200 60"
        className="absolute top-6 left-[5%] w-24 sm:top-12 sm:w-40 md:w-56"
        style={{ animation: "drift 18s ease-in-out infinite" }}
      >
        <path
          d={cloudPath}
          fill="#F4FBFF"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 200 60"
        className="absolute top-24 right-[6%] w-20 sm:top-36 sm:w-32 md:w-48"
        style={{ animation: "drift 22s ease-in-out infinite reverse" }}
      >
        <path
          d={cloudPath}
          fill="#F4FBFF"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        viewBox="0 0 200 60"
        className="absolute top-64 left-[25%] hidden w-28 sm:block"
        style={{ animation: "drift 26s ease-in-out infinite" }}
      >
        <path
          d={cloudPath}
          fill="#F4FBFF"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function Bubbles() {
  const bubbles = [
    { left: "8%", size: 14, delay: "0s", dur: "8s" },
    { left: "18%", size: 9, delay: "2s", dur: "6s" },
    { left: "78%", size: 12, delay: "1s", dur: "9s" },
    { left: "88%", size: 8, delay: "3.5s", dur: "7s" },
    { left: "42%", size: 10, delay: "4s", dur: "10s" },
  ];
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 sm:h-72 md:h-80"
    >
      {bubbles.map((b, i) => (
        <span
          key={i}
          className="absolute bottom-0 rounded-full border-2 border-ink bg-foam/70"
          style={{
            left: b.left,
            width: `${b.size}px`,
            height: `${b.size}px`,
            animation: `bubble ${b.dur} ease-in ${b.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}

function Whale() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute bottom-10 -left-4 z-0 hidden w-36 sm:bottom-24 sm:left-10 sm:block sm:w-56 md:w-72"
      style={
        {
          ["--tilt" as string]: "-6deg",
          animation: "bob 5s ease-in-out infinite",
        } as React.CSSProperties
      }
    >
      <svg viewBox="0 0 260 180" className="h-full w-full">
        <g
          style={{
            transformOrigin: "60px 50px",
            animation: "spout 3.5s ease-in-out infinite",
          }}
        >
          <ellipse
            cx="60"
            cy="35"
            rx="6"
            ry="14"
            fill="#A6E0F5"
            stroke="#0A1F2E"
            strokeWidth="3"
          />
          <circle
            cx="55"
            cy="18"
            r="5"
            fill="#F4FBFF"
            stroke="#0A1F2E"
            strokeWidth="3"
          />
          <circle
            cx="68"
            cy="12"
            r="4"
            fill="#F4FBFF"
            stroke="#0A1F2E"
            strokeWidth="3"
          />
          <circle
            cx="62"
            cy="6"
            r="3"
            fill="#F4FBFF"
            stroke="#0A1F2E"
            strokeWidth="3"
          />
        </g>

        <path
          d="M30 110 Q30 60 90 60 Q170 50 210 90 Q245 95 250 75 Q252 120 220 130 Q170 160 90 155 Q35 150 30 110 Z"
          fill="#2A8FBF"
          stroke="#0A1F2E"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        <path
          d="M40 130 Q70 165 130 158 Q180 152 215 130 Q200 142 170 145 Q120 150 80 145 Q55 142 40 130 Z"
          fill="#A6E0F5"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        <path
          d="M210 90 Q255 60 252 55 Q258 95 240 110 Z"
          fill="#2A8FBF"
          stroke="#0A1F2E"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        <circle
          cx="80"
          cy="95"
          r="9"
          fill="#F4FBFF"
          stroke="#0A1F2E"
          strokeWidth="3"
        />
        <circle cx="82" cy="97" r="4" fill="#0A1F2E" />
        <circle cx="84" cy="95" r="1.5" fill="#F4FBFF" />

        <path
          d="M95 120 Q110 130 130 120"
          fill="none"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <path
          d="M60 75 Q90 70 95 95"
          fill="none"
          stroke="#0A1F2E"
          strokeWidth="3"
          strokeLinecap="round"
        />

        <ellipse
          cx="170"
          cy="115"
          rx="14"
          ry="6"
          fill="#FF6B6B"
          opacity="0.45"
        />
      </svg>
    </div>
  );
}

function Waves() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 -z-10"
    >
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="block h-20 w-full sm:h-32 md:h-40"
      >
        <path
          d="M0 80 Q120 20 240 70 T 480 70 T 720 70 T 960 70 T 1200 70 T 1440 70 L1440 180 L0 180 Z"
          fill="#2A8FBF"
          stroke="#0A1F2E"
          strokeWidth="4"
        />
      </svg>
      <svg
        viewBox="0 0 1440 180"
        preserveAspectRatio="none"
        className="-mt-12 block h-20 w-full sm:-mt-20 sm:h-32 md:-mt-24 md:h-40"
      >
        <path
          d="M0 100 Q120 40 240 90 T 480 90 T 720 90 T 960 90 T 1200 90 T 1440 90 L1440 180 L0 180 Z"
          fill="#0F3D5C"
          stroke="#0A1F2E"
          strokeWidth="4"
        />
      </svg>
      <div className="h-6 bg-ocean-deep" />
    </div>
  );
}
