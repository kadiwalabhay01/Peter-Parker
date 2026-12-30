import AboutHeroSection from "@/components/AboutHeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProcessSection from "@/components/ProcessSection";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactCtaSection from "@/components/ContactCtaSection";

export const metadata = { title: "About" };

export default function About() {
  return (
    <article>
      <AboutHeroSection />
      <ExperienceSection showProfileLink={false} />
      <ProcessSection />
      <SkillsSection />
      <EducationSection />
      <ContactCtaSection />
    </article>
  );
}
