import Link from "next/link";
import { aboutPillars, stats } from "@/lib/data";

export default function AboutSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-t border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="grid-cols-[38%_1fr] gap-[6%] desktop:grid">
        <div className="mb-10 flex flex-col justify-between gap-8 desktop:mb-0">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[12px] uppercase tracking-[0.2em] text-muted">
              <span
                aria-hidden="true"
                className="inline-block size-2 rounded-full bg-silk"
              />
              Profile
            </p>
            <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
              About <i>me</i>
            </h2>
          </div>

          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-6 text-[14px] desktop:max-w-[340px]">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">
                Current role
              </dt>
              <dd className="mt-1 text-ink">Page Worldwide</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">
                Based in
              </dt>
              <dd className="mt-1 text-ink">Noida, India</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">
                Education
              </dt>
              <dd className="mt-1 text-ink">BCA · GEU ’25</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.16em] text-muted">
                Focus
              </dt>
              <dd className="mt-1 text-ink">React &amp; Next.js</dd>
            </div>
          </dl>
        </div>

        <div>
          <p className="mb-6 max-w-[28ch] font-serif text-[clamp(30px,3.3vw,64px)] font-normal leading-[1.06] tracking-tight">
            I craft <i className="text-silk">reliable, fast</i> web interfaces
            for teams that care about the details.
          </p>
          <p className="mb-4 max-w-[58ch] text-[clamp(16px,1.25vw,21px)] font-normal leading-[1.6] text-muted">
            I’m a frontend developer working at Page Worldwide in Noida. Over
            the past year and a half, I’ve built everything from a
            full-featured conference registration system for MPAICON to a
            50-page, API-driven research platform for INCLEN Trust.
          </p>
          <p className="mb-9 max-w-[58ch] text-[clamp(16px,1.25vw,21px)] font-normal leading-[1.6] text-muted">
            I especially enjoy sweating the parts people notice when they go
            wrong — a menu that refuses to fit on a phone, a sluggish page load,
            or a form that loses your progress halfway through.
          </p>

          <div className="mb-10 grid gap-6 border-t border-rule pt-7 split:grid-cols-3">
            {aboutPillars.map((item) => (
              <div key={item.index}>
                <span className="text-[12px] font-medium tracking-[0.16em] text-silk">
                  {item.index}
                </span>
                <h3 className="mt-2 font-serif text-[clamp(22px,1.8vw,30px)] leading-[1.05] tracking-[-.03em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14px] font-normal leading-[1.55] text-muted">
                  {item.copy}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-7 text-[15px]">
            <Link className="border-b pb-0.5" href="/about">
              More about me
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
      </div>

      {/* Impact stats strip */}
      <div className="mt-14 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-rule pt-10 text-center desktop:mt-20 desktop:grid-cols-4 desktop:pt-12">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-[clamp(38px,4.4vw,76px)] leading-[.95] tracking-[-.045em] text-ink">
              {stat.value}
            </p>
            <p className="mt-2 text-[13px] font-normal text-muted desktop:text-[14px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
