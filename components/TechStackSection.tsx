import TechOrbit from "@/components/TechOrbit";

export default function TechStackSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] overflow-x-clip border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          Tech <i>stack</i>
        </h2>
        <p className="max-w-[34ch] text-[14px] text-muted desktop:text-[16px]">
          Hover or click any icon to inspect the technologies I build with.
        </p>
      </div>
      <TechOrbit />
    </section>
  );
}
