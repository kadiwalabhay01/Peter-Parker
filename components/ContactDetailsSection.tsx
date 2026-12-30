import ContactForm from "@/components/ContactForm";
import { profile } from "@/lib/data";

export default function ContactDetailsSection() {
  return (
    <section className="mx-[6vw] desktop:mx-[5vw] border-t border-rule py-[clamp(64px,8.5vw,130px)]">
      <div className="grid-cols-[40%_1fr] gap-[8%] desktop:grid">
        <div className="mb-14 flex flex-col justify-between gap-10 desktop:mb-0">
          <div className="space-y-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Email
              </p>
              <a
                className="mt-1.5 inline-block break-all border-b pb-0.5 text-[clamp(18px,2vw,30px)]"
                href={"mailto:" + profile.email}
              >
                {profile.email}
              </a>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Phone
              </p>
              <a
                className="mt-1.5 inline-block border-b pb-0.5 text-[clamp(20px,2vw,30px)]"
                href="tel:+919756396006"
              >
                {profile.phone}
              </a>
            </div>

            <div>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
                Location
              </p>
              <p className="mt-1.5 text-[16px] text-ink">{profile.location}</p>
            </div>
          </div>

          <div className="space-y-5 border-t border-rule pt-7">
            <p className="flex items-center gap-2.5 text-[14px] text-muted">
              <span
                aria-hidden="true"
                className="inline-block size-2 rounded-full bg-silk"
              />
              Open to frontend opportunities &amp; freelance collaborations
            </p>
            <div className="flex flex-wrap gap-6 text-[14px]">
              <a
                className="border-b border-rule pb-0.5 hover:border-silk"
                download
                href="/Abhay-Sharma-CV.pdf"
              >
                Download CV
              </a>
              <a
                className="border-b border-rule pb-0.5 text-muted hover:border-silk"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
              <a
                className="border-b border-rule pb-0.5 text-muted hover:border-silk"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                className="border-b border-rule pb-0.5 text-muted hover:border-silk"
                href={profile.leetcode}
                target="_blank"
                rel="noreferrer"
              >
                LeetCode
              </a>
            </div>
          </div>
        </div>

        <div>
          <p className="mb-8 max-w-[46ch] text-[15px] leading-[1.6] text-muted">
            Prefer sending a quick note? Fill out the form below and your
            message will land straight in my inbox.
          </p>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
