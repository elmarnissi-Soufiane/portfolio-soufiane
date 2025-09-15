"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin } from "lucide-react"

export default function ExperienceSection() {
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

    const element = document.getElementById("experience")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const experiences = [
    {
      period: "Jan 2025 - Aujourd'hui",
      title: "Développeur Full-Stack",
      company: "Refonte Site Assurance",
      location: "Remote",
      description:
        "Refonte complète d'un site d'assurance utilisant Angular pour le frontend et Symfony pour le backend. Amélioration de l'expérience utilisateur et optimisation des performances.",
      technologies: ["Angular", "Symfony", "TypeScript", "PHP", "NGRX", "DOCKER", "REST API"],
    },
    {
      period: "Mars 2024 - Juin 2024",
      title: "Développeur Plugin",
      company: "Jalios",
      location: "Stage",
      description:
        "Développement d'un plugin de communication pour la plateforme Jalios. Intégration de fonctionnalités de messagerie et de collaboration en temps réel.",
      technologies: ["Java", "JavaScript", "Jalios Platform", "WebSocket"],
    },
    {
      period: "Déc 2024 - Avr 2025",
      title: "Développeur Application Web Portable Gestion Sport/Fitness",
      company: "Projet Association",
      location: "Projet Personnel",
      description:
        "Développement d'une application web portable pour la gestion complète d'une association de sport et fitness incluant adhérents, planning, et suivi des activités.",
      technologies: ["Spring Boot", "Thymeleaf", "MySQL", "Java"],
    },
    {
      period: "Nov 2023 - Jan 2024",
      title: "Développeur Web Conférences Université",
      company: "Projet Université",
      location: "Projet Personnel",
      description:
        "Développement d'une application web pour la gestion des conférences universitaires, planning, inscriptions, et reporting.",
      technologies: ["Laravel", "Bootstrap", "MySQL", "PHP"],
    },
    {
      period: "Juin 2023 - Sept 2023",
      title: "Développeur Mobile IA",
      company: "Projet OCR Tifinaghe",
      location: "Projet Personnel",
      description:
        "Développement d'une application mobile de reconnaissance du texte Tifinaghe avec OCR, traduction automatique et fonctionnalités Speech-to-Text.",
      technologies: ["Flutter", "React Native", "OCR", "IA", "Speech Recognition", "Traduction", "Machine Learning", "Python", "TensorFlow", "Deep Learning", "kaggle"],
    },
    {
      period: "Juillet 2021 - Sept 2021",
      title: "Développeur Web",
      company: "Espace Numérique Étudiant",
      location: "Stage",
      description:
        "Conception et réalisation d'un espace numérique pour étudiants avec plus de 4000 utilisateurs. Développement de fonctionnalités de gestion académique et sociale.",
      technologies: ["PHP", "MySQL", "JavaScript", "Bootstrap", "Apache", "Laravel", "Vue.js", "Vue Bootstrap", "Axios"],
    },
    {
      period: "2021",
      title: "Développeur Site Web E-Commerce",
      company: "Projet E-Commerce",
      location: "Projet Personnel",
      description:
        "Création d’un site web e-commerce avec gestion complète administrateur et client, utilisant JEE Native, MySQL, HTML, CSS, et JavaScript.",
      technologies: ["JEE Native", "MySQL", "HTML", "CSS", "JavaScript"],
    },
    {
      period: "Avr 2019 - Juil 2019",
      title: "Développeur Gestion Consommation d’Eau Potable",
      company: "Projet Association",
      location: "Stage",
      description:
        "Développement d'une application desktop pour la gestion de la consommation d'eau potable, incluant suivi des relevés et reporting.",
      technologies: ["C#", ".NET", "SQL Server", "WinForms/WPF"],
    },
  ]

  return (
    <section id="experience" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Expérience Professionnelle</h2>
          <p className="text-lg text-muted-foreground">Mon parcours professionnel et les projets marquants</p>
        </div>

        <div className="relative">
          <div className="timeline-line absolute left-4 top-0 bottom-0"></div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`timeline-item relative pl-12 transition-all duration-700 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <Card className="hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground mb-1">{exp.title}</h3>
                        <p className="text-accent font-medium">{exp.company}</p>
                      </div>
                      <div className="flex flex-col md:items-end mt-2 md:mt-0">
                        <div className="flex items-center text-sm text-muted-foreground mb-1">
                          <Calendar className="h-4 w-4 mr-1" />
                          {exp.period}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <MapPin className="h-4 w-4 mr-1" />
                          {exp.location}
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span key={tech} className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
