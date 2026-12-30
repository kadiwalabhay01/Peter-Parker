import { profile } from "@/lib/data";
export default function Footer() {
  return (
    <footer className="mx-[6vw] desktop:mx-[5vw] flex flex-col items-start justify-between gap-5 border-t border-rule py-9 text-[14px] desktop:flex-row desktop:items-center desktop:text-[15px]">
      <a href="#main">Back to top</a>
      <div className="flex flex-wrap gap-x-[clamp(16px,3vw,64px)] gap-y-3">
        <a href={profile.github}>GitHub</a>
        <a href={profile.linkedin}>LinkedIn</a>
        <a href={profile.leetcode}>LeetCode</a>
      </div>
    </footer>
  );
}
