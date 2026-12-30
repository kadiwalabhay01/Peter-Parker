import Link from "next/link";
import ProjectExplorer from "@/components/ProjectExplorer";

export default function SelectedWorkSection() {
  return (
    <section
      id="work"
      className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]"
    >
      <div className="mb-10 flex items-end justify-between gap-3 desktop:mb-14 desktop:gap-5">
        <h2 className="font-serif text-[10vw] leading-[.92] tracking-[-.045em] desktop:text-[clamp(56px,8vw,148px)]">
          Selected <i>work</i>
        </h2>
        <Link
          className="whitespace-nowrap border-b pb-0.5 text-[13px] desktop:text-[16px]"
          href="/projects"
        >
          All projects
        </Link>
      </div>
      <ProjectExplorer featured />
    </section>
  );
}
