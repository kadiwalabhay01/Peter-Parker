import WebScene from "@/components/WebScene";
import { profile } from "@/lib/data";
export const metadata = { title: "Contact" };
export default function Contact() {
  return (
    <section className="relative isolate flex items-end desktop:items-center px-[6vw] desktop:px-[5vw] h-[92svh] min-h-[690px] pb-[50px] desktop:h-auto desktop:min-h-[max(620px,calc(100svh_-_100px))] desktop:pb-0">
      <WebScene />
      <div>
        <h1 className="pointer-events-none font-serif leading-[.93] tracking-[-.045em] mb-5 text-[18vw] desktop:mb-[50px] desktop:text-[11vw]">
          Say <i>hello.</i>
        </h1>
        <a
          className="border-b text-[5.4vw] leading-[1.8] desktop:text-[clamp(19px,2.3vw,50px)]"
          href={"mailto:" + profile.email}
        >
          {profile.email}
        </a>
        <br />
        <a
          className="border-b text-[5.4vw] leading-[1.8] desktop:text-[clamp(19px,2.3vw,50px)]"
          href="tel:+919756396006"
        >
          {profile.phone}
        </a>
        <p className="mt-6">
          <a
            className="border-b leading-[1.8]"
            download
            href="/Abhay-Sharma-CV.pdf"
          >
            Download CV
          </a>
        </p>
      </div>
    </section>
  );
}
