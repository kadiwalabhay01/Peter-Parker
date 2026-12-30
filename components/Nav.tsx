"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function Nav() {
  const path = usePathname();
  return (
    <header className="pointer-events-none absolute inset-x-0 top-0 z-3 flex items-center justify-between gap-3 bg-[linear-gradient(var(--color-paper)_12%,#0c0b0be6_55%,transparent)] pt-[18px] pb-[30px] text-[13px] desktop:gap-5 desktop:pt-6 desktop:pb-11 desktop:text-[16px] [&_a]:pointer-events-auto px-[6vw] desktop:px-[5vw]">
      <Link
        className="shrink-0 pr-[9px] font-serif text-[32px] font-normal leading-[.95] tracking-[-.16em] desktop:text-[44px]"
        href="/"
        aria-label="Abhay Sharma home"
      >
        A<i className="relative top-1">S</i>
      </Link>
      <nav className="flex shrink-0 gap-[clamp(14px,3vw,64px)]">
        {["About", "Projects", "Contact"].map((label) => (
          <Link
            className="whitespace-nowrap aria-[current=page]:text-silk"
            aria-current={
              path === "/" + label.toLowerCase() ? "page" : undefined
            }
            key={label}
            href={"/" + label.toLowerCase()}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
