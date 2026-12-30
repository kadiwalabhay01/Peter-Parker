const certifications = [
  "Ethical Hacking",
  "Quantum Computing",
  "Tech Wizard Quiz",
];

export default function EducationSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          Education
        </h2>
        <p className="max-w-[34ch] text-[14px] text-muted desktop:text-[16px]">
          Academic background and technical certifications.
        </p>
      </div>

      <div className="grid gap-10 border-t border-rule pt-9 desktop:grid-cols-2 desktop:gap-8 desktop:pt-12">
        <div className="border-b border-rule pb-8 desktop:border-r desktop:border-b-0 desktop:pr-8 desktop:pb-0">
          <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-silk">
            2022 — 2025
          </span>
          <h3 className="mt-3 font-serif text-[clamp(30px,2.8vw,48px)] leading-[1.02] tracking-[-.035em]">
            Bachelor of Computer Applications
          </h3>
          <p className="mt-3 text-[15px] font-normal text-muted">
            Graphic Era University, Dehradun
          </p>
        </div>

        <div>
          <span className="text-[12px] font-medium uppercase tracking-[0.16em] text-silk">
            Certifications
          </span>
          <ul className="mt-4 divide-y divide-rule border-t border-b border-rule">
            {certifications.map((cert, idx) => (
              <li
                key={cert}
                className="flex items-center justify-between gap-4 py-3.5 text-[15px] text-ink"
              >
                <span>{cert}</span>
                <span className="text-[12px] tracking-[0.14em] text-muted">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
