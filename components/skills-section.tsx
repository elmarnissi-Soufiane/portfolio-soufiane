"use client"

import { useEffect, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Settings, GitBranch } from "lucide-react"

export default function SkillsSection() {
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

    const element = document.getElementById("competences")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: "Langages",
      icon: <Code className="h-8 w-8 text-accent" />,
      skills: [
        { name: "Symfony", level: 90 },
        { name: "Java", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "PHP", level: 85 },
        { name: "Python", level: 75 },
        { name: "C/C++", level: 70 },
        { name: "C#", level: 65 },
      ],
    },
    {
      title: "Frameworks & Technologies",
      icon: <Settings className="h-8 w-8 text-accent" />,
      skills: [
        { name: "Spring Boot", level: 85 },
        { name: "Angular", level: 88 },
        { name: "Next.js", level: 80 },
        { name: "TypeScript", level: 85 },
        { name: "Bootstrap", level: 90 },
        { name: "Laravel", level: 75 },
        { name: "ASP.NET", level: 70 },
      ],
    },
    {
      title: "Bases de données",
      icon: <Database className="h-8 w-8 text-accent" />,
      skills: [
        { name: "MySQL", level: 90 },
        { name: "MariaDB", level: 85 },
        { name: "Firebase", level: 80 },
        { name: "OracleDB", level: 75 },
        { name: "MongoDB", level: 70 },
        { name: "Cassandra", level: 65 },
        { name: "HBase", level: 60 },
      ],
    },
    {
      title: "Outils",
      icon: <GitBranch className="h-8 w-8 text-accent" />,
      skills: [
        { name: "Git", level: 90 },
        { name: "GitLab", level: 85 },
        { name: "GitHub", level: 90 },
        { name: "Agile (Scrum)", level: 80 },
      ],
    },
  ]

  return (
    <section id="competences" className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Compétences Techniques</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Une expertise approfondie dans les technologies modernes de développement web et mobile
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <Card
              key={category.title}
              className={`transition-all duration-700 ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
              style={{ animationDelay: `${categoryIndex * 200}ms` }}
            >
              <CardContent className="p-6">
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h3 className="text-xl font-semibold ml-3">{category.title}</h3>
                </div>

                <div className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">{skill.name}</span>
                        <span className="text-sm text-muted-foreground">{skill.level}%</span>
                      </div>
                      <div className="w-full bg-border rounded-full h-2">
                        <div
                          className={`bg-accent h-2 rounded-full transition-all duration-1000 ${
                            isVisible ? "skill-bar" : "w-0"
                          }`}
                          style={{
                            width: isVisible ? `${skill.level}%` : "0%",
                            animationDelay: `${categoryIndex * 200 + skillIndex * 100}ms`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
