"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap } from "lucide-react"

export default function EducationSection() {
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

    const element = document.getElementById("formation")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const education = [
    {
      degree: "Diplôme d'Ingénieur d'État",
      field: "Informatique et Systèmes d'Information",
      institution: "École Nationale des Sciences Appliquées",
      period: "2022 - 2024",
      description: "Formation approfondie en génie logiciel, intelligence artificielle, et systèmes distribués.",
    },
    {
      degree: "Licence Professionnelle",
      field: "Développement Web et Mobile",
      institution: "Faculté des Sciences et Techniques",
      period: "2020 - 2021",
      description: "Spécialisation en développement d'applications web et mobiles avec les technologies modernes.",
    },
    {
      degree: "Technicien Spécialisé",
      field: "Développement Informatique",
      institution: "Institut Spécialisé de Technologie Appliquée",
      period: "2017 - 2019",
      description: "Formation technique en programmation, bases de données et développement d'applications.",
    },
  ]

  return (
    <section id="formation" className="py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Formation Académique
          </h2>
          <p className="text-lg text-muted-foreground">
            Mon parcours éducatif et mes qualifications
          </p>
        </div>

        <div className="relative border-l border-gray-300 dark:border-slate-600 ml-4">
          {education.map((edu, index) => (
            <div key={index} className="mb-10 ml-6 relative">
              {/* Icône */}
              <span
                className="absolute -left-3 z-10 flex h-6 w-6 items-center justify-center 
                rounded-full bg-primary text-white ring-4 ring-white dark:ring-slate-800"
              >
                <GraduationCap className="h-4 w-4" />
              </span>

              {/* Contenu */}
              <div
                className={`p-6 pl-8 bg-card rounded-xl shadow-md hover:shadow-lg 
                transition-all duration-500 ${isVisible ? "animate-fade-in-up" : "opacity-0"
                  }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-bold text-blue-700 dark:text-blue-400">
                    {edu.degree}
                  </h3>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {edu.period}
                  </span>
                </div>
                <p className="text-cyan-600 dark:text-cyan-300 font-medium">
                  {edu.field}
                </p>
                <p className="text-gray-600 dark:text-gray-400 mb-2">
                  {edu.institution}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-300">
                  {edu.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Section Langues */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">
            Langues
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Français", stars: 5 },
              { name: "Anglais", stars: 4 },
              { name: "Arabe", stars: 5 },
            ].map((lang, idx) => (
              <Card
                key={lang.name}
                className={`text-center transform transition-all duration-700 hover:scale-105 hover:shadow-xl 
                  bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-slate-900 
                  rounded-2xl border border-transparent hover:border-indigo-200 
                  ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
                style={{ transitionDelay: `${600 + idx * 150}ms` }}
              >
                <CardContent className="p-6">
                  <h4 className="text-lg font-semibold mb-3 text-indigo-700 dark:text-indigo-300">
                    {lang.name}
                  </h4>
                  <div className="flex items-center justify-center mb-3">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`h-6 w-6 mx-0.5 transition-colors duration-500 ${i < lang.stars
                          ? "text-yellow-400 drop-shadow-glow animate-pulse-star"
                          : "text-gray-300 dark:text-gray-600"
                          }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 
                          1 0 00.95.69h4.184c.969 0 1.371 1.24.588 
                          1.81l-3.39 2.462a1 1 0 00-.364 
                          1.118l1.287 3.957c.3.921-.755 
                          1.688-1.54 1.118l-3.39-2.462a1 
                          1 0 00-1.176 0l-3.39 
                          2.462c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 
                          1 0 00-.364-1.118L2.05 9.385c-.783-.57-.38-1.81.588-1.81h4.183a1 
                          1 0 00.951-.69l1.287-3.958z" />
                      </svg>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
