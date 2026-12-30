import type { Metadata } from "next";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import "./globals.css";
export const metadata: Metadata = {
  title: {
    default: "Abhay Sharma | Frontend Developer",
    template: "%s | Abhay Sharma",
  },
  description:
    "Abhay Sharma — Frontend Developer. Explore responsive websites, client projects, experience and skills in React, Next.js and Tailwind CSS.",
  keywords: [
    "Abhay Sharma",
    "frontend developer",
    "Next.js",
    "React",
    "developer portfolio",
  ],
  openGraph: {
    type: "website",
    title: "Abhay Sharma | Frontend Developer",
    description:
      "Frontend Developer building responsive, API-driven websites with React, Next.js and Tailwind CSS.",
    siteName: "Abhay Sharma",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhay Sharma | Frontend Developer",
    description:
      "Frontend Developer building responsive, API-driven websites with React, Next.js and Tailwind CSS.",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="scheme-dark overflow-x-clip bg-paper motion-safe:scroll-smooth"
    >
      <body className="group isolate overflow-x-clip font-sans font-medium leading-[1.45] tracking-tight text-ink selection:bg-silk selection:text-white [&.dragging]:cursor-grabbing [&.dragging]:select-none [&_:is(a,button,input)]:z-3 [&_:is(a,button,input):not(.fixed)]:relative [&_:is(a,button)]:transition-colors [&_:is(a,button)]:duration-240 [&_:is(a,button):hover]:text-silk [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-silk [&_:focus-visible]:outline-offset-4 motion-reduce:[&_*]:transition-none!">
        <a
          href="#main"
          className="fixed -left-[300px] z-10! bg-paper focus:left-2.5"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
