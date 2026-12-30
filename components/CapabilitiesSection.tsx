import { capabilities } from "@/lib/data";

export default function CapabilitiesSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          What I <i>build</i>
        </h2>
        <p className="max-w-[34ch] text-[14px] text-muted desktop:text-[16px]">
          From pixel-sharp interfaces to production-ready multi-page systems.
        </p>
      </div>
      <div className="grid gap-8 border-t border-rule pt-9 desktop:grid-cols-3 desktop:pt-12">
        {capabilities.map((cap) => (
          <div
            key={cap.index}
            className="flex flex-col justify-between gap-7 border-b border-rule pb-8 last:border-b-0 last:pb-0 desktop:border-b-0 desktop:border-r desktop:pr-8 desktop:pb-0 desktop:last:border-r-0 desktop:last:pr-0"
          >
            <div>
              <span className="text-[12px] font-medium tracking-[0.18em] text-silk">
                {cap.index}
              </span>
              <h3 className="mt-3 font-serif text-[clamp(30px,2.7vw,48px)] leading-[1.02] tracking-[-.04em]">
                {cap.title}
              </h3>
              <p className="mt-4 text-[15px] font-normal leading-[1.6] text-muted">
                {cap.description}
              </p>
            </div>
            <ul className="flex flex-wrap gap-x-4 gap-y-2 text-[12px] uppercase tracking-[0.12em] text-ink/75">
              {cap.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
