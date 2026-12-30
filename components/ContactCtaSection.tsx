import Link from "next/link";
import { profile } from "@/lib/data";

export default function ContactCtaSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] py-[clamp(72px,10vw,150px)]">
      <p className="mb-4 text-[12px] uppercase tracking-[0.2em] text-silk">
        Let’s work together
      </p>
      <h2 className="max-w-[14ch] font-serif text-[clamp(44px,7.2vw,132px)] leading-[.92] tracking-[-.045em]">
        Have a project in <i>mind?</i>
      </h2>
      <div className="mt-9 flex flex-col items-start gap-6 desktop:mt-12 desktop:flex-row desktop:items-end desktop:justify-between">
        <a
          className="break-all border-b pb-0.5 text-[clamp(18px,2.4vw,42px)] leading-[1.35]"
          href={"mailto:" + profile.email}
        >
          {profile.email}
        </a>
        <div className="flex flex-wrap gap-7 text-[15px]">
          <Link className="border-b pb-0.5" href="/contact">
            Contact page
          </Link>
          <a
            className="border-b border-rule pb-0.5 text-muted hover:border-silk"
            download
            href="/Abhay-Sharma-CV.pdf"
          >
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
}
