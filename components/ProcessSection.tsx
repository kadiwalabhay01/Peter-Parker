import { processSteps } from "@/lib/data";

export default function ProcessSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          How I <i>work</i>
        </h2>
        <p className="max-w-[34ch] text-[14px] text-muted desktop:text-[16px]">
          A straightforward three-step workflow from brief to launch.
        </p>
      </div>

      <div className="grid gap-8 border-t border-rule pt-9 desktop:grid-cols-3 desktop:pt-12">
        {processSteps.map((step) => (
          <div
            key={step.index}
            className="border-b border-rule pb-8 last:border-b-0 last:pb-0 desktop:border-r desktop:border-b-0 desktop:pr-8 desktop:pb-0 desktop:last:border-r-0 desktop:last:pr-0"
          >
            <span className="text-[12px] font-medium tracking-[0.18em] text-silk">
              {step.index}
            </span>
            <h3 className="mt-3 font-serif text-[clamp(30px,2.7vw,48px)] leading-[1.02] tracking-[-.04em]">
              {step.title}
            </h3>
            <p className="mt-4 text-[15px] font-normal leading-[1.6] text-muted">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
