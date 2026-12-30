import Link from "next/link";
import WebScene from "@/components/WebScene";
import { aboutPillars, profile, stats } from "@/lib/data";

export default function AboutHeroSection() {
  return (
    <>
      <section className="relative isolate flex items-end px-[6vw] desktop:px-[5vw] pt-[104px] pb-[34px] min-h-[290px] desktop:h-[clamp(360px,54svh,680px)] desktop:pb-[52px]">
        <WebScene small />
        <div className="flex w-full flex-col items-start justify-between gap-4 desktop:flex-row desktop:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[12px] uppercase tracking-[0.2em] text-muted">
              <span
                aria-hidden="true"
                className="inline-block size-2 rounded-full bg-silk"
              />
              Profile
            </p>
            <h1 className="pointer-events-none font-serif text-[16vw] leading-[.9] tracking-[-.045em] desktop:text-[length:min(14vw,24vh)]">
              About <i>me</i>
            </h1>
          </div>
          <p className="max-w-[28ch] text-[14px] text-muted desktop:text-right desktop:text-[16px]">
            Frontend Developer
            <br />
            Noida, Uttar Pradesh, India
          </p>
        </div>
      </section>

      <section className="mx-[6vw] desktop:mx-[5vw] border-t border-b border-rule py-[clamp(64px,8.5vw,130px)]">
        <div className="grid-cols-[38%_1fr] gap-[6%] desktop:grid">
          <div className="mb-10 flex flex-col justify-between gap-8 desktop:mb-0">
            <div>
              <h2 className="font-serif text-[clamp(40px,4.4vw,76px)] leading-[.95] tracking-[-.045em]">
                {profile.name}
              </h2>
              <p className="mt-2 text-[14px] text-muted">{profile.role}</p>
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
                  Experience
                </dt>
                <dd className="mt-1 text-ink">1.5+ years</dd>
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
            <p className="mb-6 max-w-[28ch] font-serif text-[clamp(26px,3.3vw,64px)] font-normal leading-[1.06] tracking-tight">
              I build <i className="text-silk">thoughtful, fast</i> websites
              that hold up in real use.
            </p>
            <p className="mb-4 max-w-[58ch] text-[clamp(16px,1.25vw,21px)] font-normal leading-[1.6] text-muted">
              I’m a frontend developer working at Page Worldwide in Noida. My
              day-to-day work ranges from conference registration forms and
              payment flows to multi-page healthcare research platforms powered
              by REST APIs.
            </p>
            <p className="mb-9 max-w-[58ch] text-[clamp(16px,1.25vw,21px)] font-normal leading-[1.6] text-muted">
              I especially enjoy the parts people only notice when they go wrong
              — a menu that refuses to fit on a phone, sluggish layout shifts,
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
              <a
                className="border-b pb-0.5"
                download
                href="/Abhay-Sharma-CV.pdf"
              >
                Download CV
              </a>
              <Link
                className="border-b border-rule pb-0.5 text-muted hover:border-silk"
                href="/projects"
              >
                View projects
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-y-8 gap-x-6 border-t border-rule pt-10 text-center desktop:mt-20 desktop:grid-cols-4 desktop:pt-12">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-[clamp(30px,4.4vw,76px)] leading-[.95] tracking-[-.045em] text-ink">
                {stat.value}
              </p>
              <p className="mt-2 text-[13px] font-normal text-muted desktop:text-[14px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
