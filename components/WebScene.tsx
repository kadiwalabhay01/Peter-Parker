"use client";
import { useEffect, useRef } from "react";
export default function WebScene({ small = false }: { small?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let live = true,
      dispose: (() => void) | undefined;
    const el = ref.current!;
    import("@/lib/scene")
      .then(({ createScene }) => {
        if (live) dispose = createScene(el, small);
      })
      .catch(() => el.setAttribute("data-fallback", ""));
    return () => {
      live = false;
      dispose?.();
    };
  }, [small]);
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-1 overflow-hidden data-[fallback]:bg-[repeating-conic-gradient(from_24deg_at_77%_51%,#fa4a35_0_0.08deg,transparent_0.15deg_12deg)] data-[fallback]:[mask-image:linear-gradient(90deg,transparent_52%,black)]"
      ref={ref}
      aria-hidden="true"
    />
  );
}
