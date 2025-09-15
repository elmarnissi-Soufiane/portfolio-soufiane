import type { Metadata } from "next"
import HeroSection from "@/components/hero-section"
import SkillsSection from "@/components/skills-section"
import ExperienceSection from "@/components/experience-section"
import ProjectsSection from "@/components/projects-section"
import EducationSection from "@/components/education-section"
import ContactSection from "@/components/contact-section"
import Navigation from "@/components/navigation"
import Footer from "@/components/footer"

export const metadata: Metadata = {
  title: "Elmarnissi Soufiane - Ingénieur Informatique / Full-Stack Developer",
  description:
    "Ingénieur en informatique spécialisé en développement web et mobile, AI et BI. Expérience en refonte de sites (Angular & Symfony), développement mobile OCR/IA, et création de plugins.",
  keywords:
    "Symfony, Angular, Spring Boot, Java, Full-Stack Developer, Ingénieur Informatique, Développement Web, Mobile, AI, BI",
  authors: [{ name: "Elmarnissi Soufiane" }],
  openGraph: {
    title: "Elmarnissi Soufiane - Ingénieur Informatique / Full-Stack Developer",
    description:
      "Ingénieur en informatique spécialisé en développement web et mobile, AI et BI. Expérience en refonte de sites (Angular & Symfony), développement mobile OCR/IA, et création de plugins.",
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Elmarnissi Soufiane - Ingénieur Informatique / Full-Stack Developer",
    description: "Ingénieur en informatique spécialisé en développement web et mobile, AI et BI.",
  },
}

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
