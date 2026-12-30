import Link from "next/link";
import { experience } from "@/lib/data";

export default function ExperienceSection({
  showProfileLink = true,
}: {
  showProfileLink?: boolean;
}) {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-b border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="mb-10 flex items-end justify-between gap-4 desktop:mb-14">
        <h2 className="font-serif text-[clamp(44px,5.2vw,96px)] leading-[.92] tracking-[-.045em]">
          Experience
        </h2>
        {showProfileLink && (
          <Link
            className="whitespace-nowrap border-b pb-0.5 text-[13px] desktop:text-[16px]"
            href="/about"
          >
            Full profile
          </Link>
        )}
      </div>
      <ul>
        {experience.map((job) => (
          <li
            key={job.company}
            className="grid gap-3 border-t border-rule py-8 last:border-b split:grid-cols-[190px_1fr] split:items-baseline split:gap-x-8 lg:grid-cols-[210px_1fr_1.15fr] desktop:py-10"
          >
            <span className="text-[13px] uppercase tracking-[0.12em] text-silk">
              {job.period}
            </span>
            <div>
              <h3 className="font-serif text-[clamp(28px,2.8vw,46px)] leading-[1.02] tracking-[-.035em]">
                {job.company}
              </h3>
              <p className="mt-1 text-[14px] text-muted">
                {job.role} · {job.location}
              </p>
            </div>
            <p className="max-w-[46ch] text-[15px] font-normal leading-[1.6] text-muted split:col-start-2 lg:col-start-auto">
              {job.summary}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
