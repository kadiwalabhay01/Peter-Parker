import WebScene from "@/components/WebScene";
import ContactDetailsSection from "@/components/ContactDetailsSection";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <article>
      <section className="relative isolate flex items-end px-[6vw] desktop:px-[5vw] pt-[104px] pb-[34px] min-h-[270px] desktop:h-[clamp(340px,46svh,560px)] desktop:pb-[52px]">
        <WebScene small />
        <div className="flex w-full flex-col items-start justify-between gap-4 desktop:flex-row desktop:items-end">
          <div>
            <p className="mb-3 flex items-center gap-2.5 text-[12px] uppercase tracking-[0.2em] text-muted">
              <span
                aria-hidden="true"
                className="inline-block size-2 rounded-full bg-silk"
              />
              Contact
            </p>
            <h1 className="pointer-events-none font-serif text-[16vw] leading-[.9] tracking-[-.045em] desktop:text-[length:min(13vw,22vh)]">
              Say <i>hello.</i>
            </h1>
          </div>
          <p className="max-w-[28ch] text-[14px] text-muted desktop:text-right desktop:text-[16px]">
            Available for collaborations, roles and interesting frontend work.
          </p>
        </div>
      </section>
      <ContactDetailsSection />
    </article>
  );
}
