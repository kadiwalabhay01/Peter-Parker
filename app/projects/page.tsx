import ProjectExplorer from "@/components/ProjectExplorer";
import WebScene from "@/components/WebScene";
export const metadata = { title: "Projects" };
export default function Projects() {
  return (
    <article className="pb-12 desktop:pb-[100px]">
      <section className="relative isolate flex items-end desktop:items-center px-[6vw] desktop:px-[5vw] pt-[90px] pb-[26px] desktop:pb-0 min-h-[220px] split:h-[clamp(245px,36svh,480px)]">
        <WebScene small />
        <h1 className="pointer-events-none font-serif leading-[.93] tracking-[-.045em] text-[18vw] split:text-[length:min(11vw,19svh)]">
          Projects
        </h1>
      </section>
      <ProjectExplorer />
    </article>
  );
}
