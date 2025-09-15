"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Github, Download } from "lucide-react"

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

  return (
    <section
      id="accueil"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary to-primary/80 text-primary-foreground"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className={`transition-all duration-1000 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}>
          {/* Profile Image Placeholder */}
          <div className="w-32 h-32 mx-auto mb-8 rounded-full overflow-hidden border-4 border-primary-foreground/30 shadow-lg">
            <Image
              src="/images/image-me-min.jpg"
              alt="Photo de profil Elmarnissi Soufiane"
              width={128}
              height={128}
              className="object-cover w-full h-full"
              priority
            />
          </div>
          {/* <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-primary-foreground/20 flex items-center justify-center">
            <div className="w-24 h-24 rounded-full bg-primary-foreground/30 flex items-center justify-center text-4xl font-bold">
              ES
            </div>
          </div> */}

          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-balance">Elmarnissi Soufiane</h1>

          <h2 className="text-xl md:text-2xl mb-6 text-primary-foreground/90">
            Ingénieur Informatique / Full-Stack Developer
          </h2>

          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto leading-relaxed text-primary-foreground/80 text-pretty">
            Ingénieur en informatique spécialisé en développement web et mobile, AI et BI. Expérience en refonte de
            sites (Angular & Symfony), développement mobile OCR/IA, et création de plugins.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              <Mail className="mr-2 h-5 w-5" />
              Me Contacter
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
              onClick={() => window.open("/Elmarnissi soufiane.pdf", "_blank")}
            >
              <Download className="mr-2 h-5 w-5" />
              Télécharger CV
            </Button>
          </div>

          <div className="flex justify-center space-x-6">
            <a
              href="mailto:soufiane1997elmarnissi@gmail.com"
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/Elmarnissi.Soufiane"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://github.com/elmarnissi-Soufiane"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-foreground/70 hover:text-primary-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
