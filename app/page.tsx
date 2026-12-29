import Link from "next/link";
import WebScene from "@/components/WebScene";
import ProjectExplorer from "@/components/ProjectExplorer";
export default function Home() {
  return (
    <>
      <section className="relative isolate flex items-end desktop:items-center px-[6vw] desktop:px-[5vw] h-svh min-h-[690px] pb-[max(154px,17svh)] desktop:min-h-[600px] desktop:pb-0">
        <WebScene />
        <h1 className="pointer-events-none -mt-[2vh] font-serif text-[length:min(25vw,14svh)] leading-[.84] tracking-[-.046em] desktop:ml-[2vw] desktop:text-[length:min(14.8vw,28svh)]">
          Abhay<i className="block pl-[6vw] desktop:pl-[7vw]">Sharma</i>
        </h1>
        <div className="absolute inset-x-[6vw] bottom-[30px] flex items-end justify-between gap-5 text-[14px] desktop:inset-x-[5vw] desktop:bottom-[5vh] desktop:text-[clamp(16px,1.37vw,24px)]">
          <p>
            Frontend Developer
            <br />
            <span className="text-muted">Noida, India</span>
          </p>
          <a className="border-b" href="#work">
            Selected work
          </a>
        </div>
      </section>
      <section className="grid-cols-[41%_1fr] gap-[4%] border-t border-rule desktop:grid mx-[6vw] desktop:mx-[5vw] border-b py-[clamp(55px,9vw,145px)]">
        <h2 className="mb-6 font-serif text-[clamp(46px,5vw,100px)] leading-[.93] tracking-[-.045em] desktop:mb-0">
          About <i>me</i>
        </h2>
        <div>
          <p className="mb-[22px] max-w-[54ch] font-serif font-normal tracking-tight leading-[1.05] text-[31px] desktop:text-[clamp(34px,3.5vw,76px)]">
            I’m a frontend developer, now working at Page Worldwide
            in Noida.
          </p>
          <p className="mb-[22px] max-w-[54ch] text-[clamp(17px,1.4vw,25px)] font-normal text-muted">
            I build websites with React and Next.js. My recent work includes a
            conference registration system for MPAICON and a research platform
            for INCLEN Trust.
          </p>
          <Link className="border-b" href="/about">
            More about me
          </Link>
        </div>
      </section>
      <section
        id="work"
        className="mx-[6vw] desktop:mx-[5vw] pt-[60px] pb-[90px] desktop:pt-[100px] desktop:pb-[130px]"
      >
        <div className="mb-8 flex items-baseline justify-between gap-2 desktop:mb-[52px] desktop:gap-5">
          <h2 className="font-serif text-[10vw] leading-[.93] tracking-[-.045em] desktop:text-[clamp(56px,8vw,148px)]">
            Selected <i>work</i>
          </h2>
          <Link
            className="whitespace-nowrap border-b text-[13px] desktop:text-[16px]"
            href="/projects"
          >
            All projects
          </Link>
        </div>
        <ProjectExplorer featured />
      </section>
    </>
  );
}
