"use client";
import { useState } from "react";
import { previews } from "@/lib/previews";
import { projects } from "@/lib/data";
const notes: Record<string, string> = {
  mpaicon:
    "Individual and group registration, payment integration and a mobile programme viewer.",
  inclen:
    "Reusable Next.js layouts for a research site with more than fifty pages of API-driven content.",
  thalassemics:
    "News, patient stories and project updates brought together through a shared content API.",
  gauravkharya:
    "A personal website with a custom admin panel for publishing updates.",
  panchamrut:
    "Story pages and responsive layouts for a South Indian café in Noida.",
  piece:
    "A PHP website built with reusable templates and responsive Tailwind layouts.",
};
export default function ProjectExplorer({
  featured = false,
}: {
  featured?: boolean;
}) {
  const [q, setQ] = useState("");
  const rows = projects.filter(
    (p) =>
      (!featured || p.featured) &&
      [p.title, p.url, p.category, ...p.stack]
        .join(" ")
        .toLowerCase()
        .includes(q.toLowerCase().trim()),
  );
  const [selected, select] = useState(projects[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const current = rows.find((p) => p.id === selected) ?? rows[0];
  if (!featured)
    return (
      <>
        <div className="mx-[6vw] desktop:mx-[5vw] flex flex-col items-start justify-between gap-2.5 py-[18px] text-[14px] desktop:flex-row desktop:items-center split:gap-5 split:py-[30px] split:text-[16px]">
          <p className="text-muted">
            Work with my teams at OakyWeb and Page Worldwide.
          </p>
          <input
            className="w-full max-w-full rounded-none border-b py-[5px] placeholder:text-muted desktop:w-[220px]"
            type="search"
            aria-label="Search by name, sector or technology"
            placeholder="Search work"
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              select("");
            }}
          />
        </div>
        {current ? (
          <div className="mx-[6vw] desktop:mx-[5vw] grid-cols-[39%_55%] items-start gap-[6%] split:grid">
            <figure className="sticky top-0 z-4 col-start-2 row-start-1 bg-paper pt-2.5 pb-3.5 split:top-[6vh] split:z-auto split:bg-transparent split:py-0 [@media(max-height:500px)]:static">
              <a
                href={current.url}
                target="_blank"
                rel="noreferrer"
                className="group/preview mx-auto block aspect-[135/85] max-h-[34svh] max-w-full overflow-hidden bg-[#181718] split:max-h-none"
                aria-label={"Visit " + current.title}
              >
                {previews[current.id] ? (
                  <img
                    className="h-full w-full object-contain transition-[scale] duration-550 motion-safe:animate-unfold motion-safe:group-hover/preview:scale-[1.025] split:h-auto"
                    key={current.id}
                    src={previews[current.id]}
                    alt={current.title + " website preview"}
                    width={1350}
                    height={850}
                  />
                ) : (
                  <span className="font-serif text-[clamp(27px,3.2vw,76px)] leading-none tracking-[-.04em] grid h-full content-center justify-items-center gap-2.5">
                    {current.title}
                    <small className="font-sans text-[14px] font-normal tracking-normal">
                      Preview unavailable
                    </small>
                  </span>
                )}
              </a>
              <figcaption>
                <div className="mt-3 flex items-center justify-between gap-3 split:mt-[21px] split:mb-2.5">
                  <h2 className="font-serif text-[clamp(27px,3.2vw,76px)] leading-none tracking-[-.04em] max-split:text-[25px]">
                    {current.title}
                  </h2>
                  <a
                    className="whitespace-nowrap border-b text-[13px] split:text-[16px]"
                    href={current.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {current.id === "semmeet" ? "Open staging" : "Visit site"}
                  </a>
                </div>
                <p className="hidden max-w-[50ch] text-muted split:block">
                  {notes[current.id] ??
                    new URL(current.url).hostname.replace(/^www\./, "")}
                </p>
                {current.extra && (
                  <a
                    className="inline-block border-b text-[14px] mt-[5px] whitespace-nowrap max-split:text-[13px] split:mt-0 split:mb-5"
                    href={current.extra.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {current.extra.label}
                  </a>
                )}
              </figcaption>
            </figure>
            <ul className="col-start-1 row-start-1">
              {rows.map((p) => (
                <li
                  className="border-t border-rule last:border-b flex items-center gap-2"
                  key={p.id}
                >
                  <button
                    className="peer min-w-0 flex-1 scroll-mt-[49svh] py-[13px] text-left font-serif text-[clamp(22px,6.8vw,28px)] leading-[1.05] tracking-[-.045em] aria-pressed:pl-[4%] aria-pressed:text-silk motion-safe:transition-[color,padding]! motion-safe:duration-[250ms,350ms]! split:scroll-mt-0 split:py-4 split:text-[clamp(26px,2.85vw,68px)]"
                    type="button"
                    aria-pressed={current.id === p.id}
                    onMouseMove={() => {
                      if (matchMedia("(hover:hover)").matches) select(p.id);
                    }}
                    onFocus={() => select(p.id)}
                    onClick={() => select(p.id)}
                  >
                    {p.title}
                  </button>
                  <a
                    href={p.url}
                    className="grid h-11 w-10 place-items-center text-[#bbb5ac] peer-aria-pressed:text-silk"
                    target="_blank"
                    rel="noreferrer"
                    aria-label={"Open " + p.title + " in a new tab"}
                  >
                    <b
                      className="relative border-t border-r before:absolute before:top-0 before:right-0 before:origin-right before:-rotate-45 before:bg-current size-3.5 before:h-px before:w-[18px]"
                      aria-hidden
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mx-[6vw] desktop:mx-[5vw]">
            No matches.{" "}
            <button className="border-b" onClick={() => setQ("")}>
              Clear search
            </button>
          </p>
        )}
      </>
    );
  return (
    <>
      <ul onMouseLeave={() => setHoveredId(null)}>
        {rows.map((p) => {
          const preview = previews[p.id];
          const showPreview = hoveredId === p.id && Boolean(preview);
          return (
            <li
              className="relative border-t border-rule last:border-b"
              key={p.id}
              onMouseEnter={() => setHoveredId(p.id)}
            >
              <a
                className="group/work grid grid-cols-[1fr_22px] items-center gap-[9px] py-6 desktop:grid-cols-[1.15fr_1fr_32px] desktop:gap-[3vw] desktop:py-[30px]"
                href={p.url}
                target="_blank"
                rel="noreferrer"
              >
                <span className="font-serif text-[clamp(29px,8.7vw,40px)] leading-[.93] tracking-[-.045em] transition-transform duration-380 group-hover/work:translate-x-[1vw] desktop:text-[clamp(38px,4.45vw,94px)]">
                  {p.title}
                </span>
                <small className="col-start-1 max-w-[32em] text-[clamp(14px,1.1vw,18px)] font-normal text-muted desktop:col-auto">
                  {notes[p.id] ??
                    (p.id === "semmeet"
                      ? "Development preview"
                      : new URL(p.url).hostname.replace(/^www\./, ""))}
                </small>
                <b
                  className="relative border-t border-r before:absolute before:top-0 before:right-0 before:origin-right before:-rotate-45 before:bg-current col-start-2 row-start-1 justify-self-end size-[13px] border-t-[1.5px] border-r-[1.5px] transition-transform duration-320 before:h-[1.5px] before:w-[17px] group-hover/work:translate-x-1 group-hover/work:-translate-y-1 desktop:col-auto desktop:row-auto desktop:size-[17px] desktop:before:w-[22px]"
                  aria-hidden
                />
              </a>
              {preview && (
                <div
                  aria-hidden="true"
                  className={`pointer-events-none fixed right-[5vw] bottom-7 z-5 hidden w-[clamp(260px,24vw,360px)] overflow-hidden border border-rule bg-[#151414] shadow-[0_24px_70px_rgba(0,0,0,0.72)] transition-all duration-300 [@media(hover:hover)_and_(min-width:980px)]:block ${
                    showPreview
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <img
                    src={preview}
                    alt=""
                    className="aspect-[135/85] h-auto w-full object-cover"
                    width={1350}
                    height={850}
                  />
                  <div className="flex items-center justify-between gap-3 border-t border-rule px-3.5 py-2.5 text-[12px] text-muted">
                    <span>{p.category}</span>
                    <span className="text-silk">{p.stack[0]}</span>
                  </div>
                </div>
              )}
              {p.extra && (
                <a
                  className="inline-block border-b text-[14px] mb-5"
                  href={p.extra.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {p.extra.label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
      {!rows.length && (
        <p className="mx-[6vw] desktop:mx-[5vw]">
          No results.{" "}
          <button className="border-b" onClick={() => setQ("")}>
            Clear search
          </button>
        </p>
      )}
    </>
  );
}
