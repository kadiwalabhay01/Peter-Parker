"use client";

import { useState, type ReactNode } from "react";

type TechItem = {
  id: string;
  name: string;
  category: string;
  icon: ReactNode;
};

type OrbitRing = {
  id: string;
  sizeClass: string;
  duration: string;
  direction: "cw" | "ccw";
  initialOffset: number;
  items: TechItem[];
};

const iconProps = {
  className: "size-[46%] block",
  viewBox: "0 0 24 24",
  fill: "currentColor",
  "aria-hidden": true as const,
};

const rings: OrbitRing[] = [
  {
    id: "inner",
    sizeClass: "w-[46%] h-[46%]",
    duration: "34s",
    direction: "cw",
    initialOffset: 24,
    items: [
      {
        id: "js",
        name: "JavaScript",
        category: "Frontend",
        icon: (
          <svg {...iconProps}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="currentColor" />
            <text
              x="12"
              y="16.5"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-sans)"
              fill="var(--color-paper)"
            >
              JS
            </text>
          </svg>
        ),
      },
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        icon: (
          <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.45">
            <circle cx="12" cy="12" r="1.9" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
          </svg>
        ),
      },
      {
        id: "php",
        name: "PHP",
        category: "Backend",
        icon: (
          <svg {...iconProps} fill="none">
            <ellipse cx="12" cy="12" rx="10" ry="5.6" stroke="currentColor" strokeWidth="1.3" />
            <text
              x="12"
              y="14.5"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              fontStyle="italic"
              fontFamily="var(--font-sans)"
              fill="currentColor"
            >
              php
            </text>
          </svg>
        ),
      },
      {
        id: "html",
        name: "HTML5",
        category: "Frontend",
        icon: (
          <svg {...iconProps}>
            <path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Zm3.2 4 .3 3.2h7l-.3 3.1-2.2.7-2.2-.7-.1-1.6H7.6l.3 3.2L12 16.3l4.1-1.4.6-6H9.4l-.2-1.8h7.7l.2-2.1H7.2Z" />
          </svg>
        ),
      },
      {
        id: "css",
        name: "CSS3",
        category: "Frontend",
        icon: (
          <svg {...iconProps}>
            <path d="M4 3h16l-1.5 15.2L12 21l-6.5-2.8L4 3Zm3.4 3.4-.2 2.1h7.5l-.2 2.1H9.1l-.2 2h5.4l-.3 2.5-2 .7-2-.7-.1-1.3H7.8l.2 2.9 4 1.3 4-1.3.7-9.8H7.4Z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "middle",
    sizeClass: "w-[68%] h-[68%]",
    duration: "48s",
    direction: "ccw",
    initialOffset: 10,
    items: [
      {
        id: "next",
        name: "Next.js",
        category: "Framework",
        icon: (
          <svg {...iconProps} fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M8.5 16.5V7.8l8.2 10.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M15.3 7.8v5.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        id: "tailwind",
        name: "Tailwind CSS",
        category: "Styling",
        icon: (
          <svg {...iconProps}>
            <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.15 14.5 6 12 6ZM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.15 9.5 12 7 12Z" />
          </svg>
        ),
      },
      {
        id: "git",
        name: "Git",
        category: "Tooling",
        icon: (
          <svg {...iconProps}>
            <path d="m21.3 10.9-8.2-8.2a1.5 1.5 0 0 0-2.2 0L9.1 4.5l2.3 2.3a1.8 1.8 0 0 1 2.3 2.3l2.2 2.2a1.8 1.8 0 1 1-1.1 1l-2-2v5.4a1.8 1.8 0 1 1-1.5 0v-5.5a1.8 1.8 0 0 1-1-2.4L8.1 5.6 2.7 11a1.5 1.5 0 0 0 0 2.1l8.2 8.2a1.5 1.5 0 0 0 2.2 0l8.2-8.2a1.5 1.5 0 0 0 0-2.2Z" />
          </svg>
        ),
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Database",
        icon: (
          <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.5">
            <ellipse cx="12" cy="6.2" rx="7.2" ry="2.8" />
            <path d="M4.8 6.2v5.6c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8V6.2" />
            <path d="M4.8 11.8v5.8c0 1.55 3.22 2.8 7.2 2.8s7.2-1.25 7.2-2.8v-5.8" />
          </svg>
        ),
      },
      {
        id: "ts",
        name: "TypeScript",
        category: "Frontend",
        icon: (
          <svg {...iconProps}>
            <rect x="2.5" y="2.5" width="19" height="19" rx="2" fill="currentColor" />
            <text
              x="12"
              y="16.5"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="var(--font-sans)"
              fill="var(--color-paper)"
            >
              TS
            </text>
          </svg>
        ),
      },
      {
        id: "vercel",
        name: "Vercel",
        category: "Deployment",
        icon: (
          <svg {...iconProps}>
            <path d="M12 4.5 21 19.5H3L12 4.5Z" />
          </svg>
        ),
      },
    ],
  },
  {
    id: "outer",
    sizeClass: "w-[88%] h-[88%]",
    duration: "64s",
    direction: "cw",
    initialOffset: 18,
    items: [
      {
        id: "github",
        name: "GitHub",
        category: "Tooling",
        icon: (
          <svg {...iconProps}>
            <path d="M12 2.5A9.5 9.5 0 0 0 9 21c.48.09.65-.2.65-.45v-1.7c-2.64.57-3.2-1.12-3.2-1.12-.43-1.1-1.06-1.4-1.06-1.4-.86-.59.07-.58.07-.58.95.07 1.46.98 1.46.98.85 1.45 2.23 1.03 2.77.79.09-.61.33-1.03.6-1.27-2.1-.24-4.32-1.05-4.32-4.68 0-1.04.37-1.88.98-2.55-.1-.24-.42-1.2.09-2.5 0 0 .8-.26 2.61.97a9.1 9.1 0 0 1 4.76 0c1.82-1.23 2.61-.97 2.61-.97.52 1.3.19 2.26.1 2.5.6.67.97 1.51.97 2.55 0 3.64-2.22 4.44-4.33 4.67.34.3.65.87.65 1.75v2.6c0 .25.17.55.66.45A9.5 9.5 0 0 0 12 2.5Z" />
          </svg>
        ),
      },
      {
        id: "node",
        name: "Node.js",
        category: "Backend",
        icon: (
          <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9L12 3Z" />
            <text
              x="12"
              y="14.5"
              textAnchor="middle"
              fontSize="7"
              fontWeight="700"
              fontFamily="var(--font-sans)"
              fill="currentColor"
              stroke="none"
            >
              JS
            </text>
          </svg>
        ),
      },
      {
        id: "python",
        name: "Python",
        category: "Language",
        icon: (
          <svg {...iconProps}>
            <path d="M11.9 2.5c-2.6 0-4.3.9-4.3 2.7v2.1h4.6v.8H5.6c-1.8 0-3.1 1.4-3.1 3.9s1.3 3.9 3.1 3.9h1.6v-2c0-1.9 1.6-3.4 3.6-3.4h4.2c1.2 0 2.1-.9 2.1-2.1V5.2c0-1.8-1.9-2.7-5.2-2.7ZM9.7 4.4a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7Z" />
            <path d="M12.1 21.5c2.6 0 4.3-.9 4.3-2.7v-2.1h-4.6v-.8h6.6c1.8 0 3.1-1.4 3.1-3.9s-1.3-3.9-3.1-3.9h-1.6v2c0 1.9-1.6 3.4-3.6 3.4H9c-1.2 0-2.1.9-2.1 2.1v3.2c0 1.8 1.9 2.7 5.2 2.7Zm2.2-1.9a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7Z" />
          </svg>
        ),
      },
      {
        id: "java",
        name: "Java",
        category: "Language",
        icon: (
          <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round">
            <path d="M8.5 11.5h7v3.2a3.5 3.5 0 0 1-7 0v-3.2Z" />
            <path d="M15.5 12h1.2a1.6 1.6 0 0 1 0 3.2h-1.2" />
            <path d="M6.5 19h11" />
            <path d="M10.5 8.5c0-1.2 1.4-1.5 1.4-2.8 0-.7-.5-1.1-.8-1.4" />
            <path d="M13.7 8.5c0-1 .9-1.2.9-2.2" />
          </svg>
        ),
      },
      {
        id: "cpp",
        name: "C++",
        category: "Language",
        icon: (
          <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.45">
            <path d="M12 3 19.8 7.5v9L12 21l-7.8-4.5v-9L12 3Z" />
            <path d="M13.2 9.8a3.2 3.2 0 1 0 0 4.4" strokeLinecap="round" />
            <path d="M15.2 12h2.2M16.3 10.9v2.2" strokeLinecap="round" />
          </svg>
        ),
      },
    ],
  },
];

export default function TechOrbit() {
  const [hovered, setHovered] = useState<TechItem | null>(null);
  const [selected, setSelected] = useState<TechItem | null>(null);
  const active = hovered ?? selected;
  // const paused = hovered !== null;

  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[min(82vw,640px)] select-none"
      role="region"
      aria-label="Interactive technology stack orbit"
    >
      {/* Ambient radial glow behind the core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[46%] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle, rgba(255,88,73,0.18) 0%, rgba(255,88,73,0.06) 42%, transparent 72%)",
          opacity: active ? 1 : 0.85,
        }}
      />

      {/* Static ring hairlines */}
      {rings.map((ring) => (
        <div
          key={ring.id + "-track"}
          aria-hidden="true"
          className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-rule/80 ${ring.sizeClass}`}
        />
      ))}

      {/* Rotating rings with counter-rotating upright icons */}
      {rings.map((ring) => {
        const spinName = ring.direction === "cw" ? "orbit-cw" : "orbit-ccw";
        const counterName = ring.direction === "cw" ? "orbit-ccw" : "orbit-cw";
        return (
          <div
            key={ring.id}
            className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 ${ring.sizeClass}`}
          >
            <div
              className="size-full motion-reduce:animate-none!"
              style={{
                animation: `${spinName} ${ring.duration} linear infinite`,
                // animationPlayState: paused ? "paused" : "running",
              }}
            >
              {ring.items.map((item, idx) => {
                const angle =
                  ring.initialOffset + (360 / ring.items.length) * idx;
                const isActive = active?.id === item.id;
                return (
                  <div
                    key={item.id}
                    className="pointer-events-none absolute inset-0"
                    style={{ transform: `rotate(${angle}deg)` }}
                  >
                    <div
                      className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{ transform: `rotate(${-angle}deg)` }}
                    >
                      <div
                        className="pointer-events-auto motion-reduce:animate-none!"
                        style={{
                          animation: `${counterName} ${ring.duration} linear infinite`,
                          // animationPlayState: paused ? "paused" : "running",
                        }}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setHovered(item)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(item)}
                          onBlur={() => setHovered(null)}
                          onClick={() =>
                            setSelected((prev) =>
                              prev?.id === item.id ? null : item,
                            )
                          }
                          aria-label={`${item.name} — ${item.category}`}
                          aria-pressed={selected?.id === item.id}
                          title={item.name}
                          className={[
                            "flex size-[clamp(30px,8vw,58px)] items-center justify-center rounded-full border bg-[#121111]/95 backdrop-blur-sm transition-all duration-300",
                            isActive
                              ? "scale-110 border-silk text-ink shadow-[0_0_24px_rgba(255,88,73,0.35)]"
                              : "border-rule text-muted hover:border-silk/80 hover:text-ink",
                          ].join(" ")}
                        >
                          {item.icon}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Center core hub */}
      <button
        type="button"
        onClick={() => setSelected(null)}
        aria-label={
          active
            ? `${active.name} (${active.category}). Click to reset core`
            : "System core"
        }
        className="absolute! top-1/2 left-1/2 z-4 flex size-[24%] min-w-[68px] min-h-[68px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-rule bg-[#090909] px-1.5 text-center shadow-[0_0_50px_rgba(255,88,73,0.14)] transition-all duration-300 hover:border-silk/60"
      >
        <span className="text-[clamp(7px,1.6vw,11px)] font-medium uppercase tracking-[0.18em] text-silk transition-all duration-200">
          {active ? active.category : "System"}
        </span>
        <span className="mt-0.5 font-sans text-[clamp(10px,2.4vw,20px)] font-bold leading-tight tracking-[0.03em] text-ink transition-all duration-200">
          {active ? active.name : "CORE"}
        </span>
      </button>
    </div>
  );
}
