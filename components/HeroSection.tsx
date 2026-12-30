import WebScene from "@/components/WebScene";

export default function HeroSection() {
  return (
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
        <a className="border-b pb-0.5" href="#work">
          Selected work
        </a>
      </div>
    </section>
  );
}
