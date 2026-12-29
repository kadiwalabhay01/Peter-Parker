import { skills } from "@/lib/data";
import WebScene from "@/components/WebScene";
export const metadata = { title: "About" };
export default function About() {
  return (
    <article className="pb-12 desktop:pb-[100px]">
      <section className="relative isolate flex items-end desktop:items-center px-[6vw] desktop:px-[5vw] pt-[70px] pb-[26px] desktop:pb-0 h-[295px] desktop:h-[clamp(350px,55svh,720px)]">
        <WebScene small />
        <h1 className="pointer-events-none font-serif leading-[.93] tracking-[-.045em] text-[18vw] desktop:text-[length:min(15vw,26vh)]">
          About <i>me</i>
        </h1>
      </section>
      <section className="grid-cols-[41%_1fr] gap-[4%] border-t border-rule desktop:grid mx-[6vw] desktop:mx-[5vw] pt-[30px] pb-2.5 desktop:py-[52px]">
        <h2 className="mb-6 font-serif text-[clamp(46px,5vw,100px)] leading-[.93] tracking-[-.045em] desktop:mb-0">
          Abhay Sharma
        </h2>
        <div>
          <p className="mb-[22px] max-w-[54ch] font-serif font-normal tracking-tight leading-[1.05] text-[clamp(34px,3.5vw,76px)]">
            I’m a frontend developer, working at Page Worldwide in
            Noida.
          </p>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            My work ranges from conference registration forms to healthcare
            research sites. I especially enjoy the parts people notice when they
            go wrong, like a menu that won’t fit on a phone or a form that loses
            your progress.
          </p>
          <a className="border-b" download href="/Abhay-Sharma-CV.pdf">
            Download CV
          </a>
        </div>
      </section>
      <section className="grid-cols-[41%_1fr] gap-[4%] border-t border-rule desktop:grid mx-[6vw] desktop:mx-[5vw] pt-[30px] pb-2.5 desktop:py-[52px]">
        <h2 className="mb-6 font-serif text-[clamp(46px,5vw,100px)] leading-[.93] tracking-[-.045em] desktop:mb-0">
          Experience
        </h2>
        <div>
          <h3 className="mb-[5px] text-[1.17em] font-semibold tracking-[-.02em]">
            Page Worldwide, Noida
          </h3>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            Frontend Developer · October 2026 – present
          </p>
          <h3 className="mb-[5px] text-[1.17em] font-semibold tracking-[-.02em]">
            OakyWeb
          </h3>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            Frontend Developer · July 2025 – September 2026
          </p>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            I continued in the same role after the companies merged. Across both
            teams, I’ve worked on healthcare, nonprofit, hospitality and
            business websites.
          </p>
        </div>
      </section>
      <section className="grid-cols-[41%_1fr] gap-[4%] border-t border-rule desktop:grid mx-[6vw] desktop:mx-[5vw] pt-[30px] pb-2.5 desktop:py-[52px]">
        <h2 className="mb-6 font-serif text-[clamp(46px,5vw,100px)] leading-[.93] tracking-[-.045em] desktop:mb-0">
          Skills
        </h2>
        <div>
          {skills.map((s) => (
            <div key={s.name}>
              <h3 className="mb-[5px] text-[1.17em] font-semibold tracking-[-.02em]">
                {s.name}
              </h3>
              <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
                {s.items.join(", ")}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="grid-cols-[41%_1fr] gap-[4%] border-t border-rule desktop:grid mx-[6vw] desktop:mx-[5vw] pt-[30px] pb-2.5 desktop:py-[52px]">
        <h2 className="mb-6 font-serif text-[clamp(46px,5vw,100px)] leading-[.93] tracking-[-.045em] desktop:mb-0">
          Education
        </h2>
        <div>
          <h3 className="mb-[5px] text-[1.17em] font-semibold tracking-[-.02em]">
            Bachelor of Computer Applications
          </h3>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            Graphic Era University, Dehradun · 2022–2025
          </p>
          <h3 className="mb-[5px] text-[1.17em] font-semibold tracking-[-.02em]">
            Certifications
          </h3>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            Ethical Hacking, Quantum Computing and Tech Wizard Quiz
          </p>
        </div>
      </section>
    </article>
  );
}
