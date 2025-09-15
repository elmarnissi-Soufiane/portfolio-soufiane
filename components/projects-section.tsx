"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Github, ExternalLink, Smartphone, Globe, Plug } from "lucide-react"

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    const element = document.getElementById("projets")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "Plugin Communication Jalios",
      description:
        "Plugin de communication avancé pour la plateforme Jalios avec messagerie temps réel et fonctionnalités collaboratives.",
      icon: <Plug className="h-8 w-8 text-accent" />,
      technologies: ["Java", "JavaScript", "Jalios Platform", "WebSocket"],
      period: "Mars 2024 - Juin 2024",
    },
    {
      title: "Application Web Portable Gestion Sport/Fitness",
      description:
        "Application web portable pour la gestion complète d'une association de sport et fitness incluant adhérents, planning, et suivi des activités.",
      icon: <Smartphone className="h-8 w-8 text-accent" />,
      technologies: ["Spring Boot", "Thymeleaf", "MySQL", "Java"],
      period: "Déc 2024 - Avr 2025",
    },
    {
      title: "Gestion Conférences Université",
      description:
        "Application web pour la gestion des conférences universitaires, planning, inscriptions, et reporting.",
      icon: <Globe className="h-8 w-8 text-accent" />,
      technologies: ["Laravel", "Bootstrap", "MySQL", "PHP"],
      period: "Nov 2023 - Jan 2024",
    },
    {
      title: "Site Web E-Learning",
      description:
        "Création d'un site web e-learning complet pour l'enseignement en ligne avec gestion des cours, utilisateurs et suivi des progrès.",
      icon: <Globe className="h-8 w-8 text-accent" />,
      technologies: ["Laravel", "Bootstrap", "MySQL", "PHP"],
      period: "2023",
    },
    {
      title: "Application OCR Tifinaghe",
      description:
        "Application mobile innovante pour la reconnaissance et traduction du texte Tifinaghe avec IA et Speech-to-Text.",
      icon: <Smartphone className="h-8 w-8 text-accent" />,
      technologies: ["React Native", "OCR", "IA", "Speech Recognition"],
      period: "Juin 2023 - Sept 2023",
    },
    {
      title: "Espace Numérique Étudiant",
      description:
        "Plateforme web complète pour la gestion académique et sociale des étudiants avec plus de 4000 utilisateurs actifs.",
      icon: <Globe className="h-8 w-8 text-accent" />,
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      period: "Juillet 2021 - Sept 2021",
    },
    {
      title: "Site Web E-Commerce",
      description:
        "Création d’un site web e-commerce avec gestion complète administrateur et client, utilisant JEE Native, MySQL, HTML, CSS, et JavaScript.",
      icon: <Globe className="h-8 w-8 text-accent" />,
      technologies: ["JEE Native", "MySQL", "HTML", "CSS", "JavaScript"],
      period: "2021",
    },
    {
      title: "Gestion Consommation d’Eau Potable",
      description:
        "Application desktop pour la gestion de la consommation d'eau potable, incluant suivi des relevés et reporting.",
      icon: <Smartphone className="h-8 w-8 text-accent" />,
      technologies: ["C#", ".NET", "SQL Server", "WinForms/WPF"],
      period: "Avr 2019 - Juil 2019",
    },
  ]


  return (
    <section id="projets" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Projets Réalisés</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une sélection de mes projets les plus significatifs démontrant mes compétences techniques
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 ${isVisible ? "animate-fade-in-up" : "opacity-0"
                }`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  {project.icon}
                  <span className="text-sm text-muted-foreground bg-accent/10 px-2 py-1 rounded">{project.period}</span>
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors">{project.title}</CardTitle>
              </CardHeader>

              <CardContent>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* <div className="flex gap-3">
                  <Button size="sm" variant="outline" className="flex-1 bg-transparent" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </a>
                  </Button>

                  <Button size="sm" className="flex-1" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Demo
                    </a>
                  </Button>
                </div> */}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
