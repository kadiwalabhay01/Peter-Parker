import { skills } from "@/lib/data";

export default function SkillsSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          Skills &amp; <i>tools</i>
        </h2>
        <p className="max-w-[34ch] text-[14px] text-muted desktop:text-[16px]">
          Technologies, tooling and practices I rely on in production.
        </p>
      </div>

      <ul>
        {skills.map((group, idx) => (
          <li
            key={group.name}
            className="grid gap-5 border-t border-rule py-8 last:border-b desktop:grid-cols-[38%_1fr] desktop:items-start desktop:gap-[6%] desktop:py-10"
          >
            <div className="flex items-baseline gap-4">
              <span className="text-[12px] font-medium tracking-[0.16em] text-silk">
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-[clamp(28px,2.7vw,44px)] leading-[1.02] tracking-[-.035em]">
                {group.name}
              </h3>
            </div>
            <ul className="flex flex-wrap gap-2.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="border border-rule bg-[#121111]/70 px-3.5 py-1.5 text-[13px] font-normal text-muted transition-colors duration-240 hover:border-silk/70 hover:text-ink desktop:text-[14px]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
