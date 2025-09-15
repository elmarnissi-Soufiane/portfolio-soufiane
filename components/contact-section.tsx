"use client"

import type React from "react"
import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Send, Linkedin, Github } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch("https://formspree.io/f/your-form-id", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        toast({
          title: "Message envoyé !",
          description: "Merci pour votre message. Je vous répondrai bientôt."
        })
        setFormData({ name: "", email: "", subject: "", message: "" })
      } else throw new Error("Erreur lors de l'envoi")
    } catch (error) {
      const mailtoLink = `mailto:soufiane1997elmarnissi@gmail.com?subject=${encodeURIComponent(
        formData.subject
      )}&body=${encodeURIComponent(
        `De: ${formData.name} (${formData.email})\n\n${formData.message}`
      )}`
      window.location.href = mailtoLink

      toast({
        title: "Redirection vers votre client email",
        description: "Le formulaire vous redirige vers votre application email.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const contactCards = [
    {
      icon: <Mail className="h-6 w-6 text-white" />,
      title: "Email",
      link: "mailto:soufiane1997elmarnissi@gmail.com",
      label: "soufiane1997elmarnissi@gmail.com",
      bg: "bg-blue-500",
      hover: "hover:bg-blue-600",
    },
    {
      icon: <Linkedin className="h-6 w-6 text-white" />,
      title: "LinkedIn",
      link: "https://linkedin.com/in/Elmarnissi.Soufiane",
      label: "Elmarnissi.Soufiane",
      bg: "bg-gradient-to-r from-blue-500 to-cyan-400",
      hover: "hover:from-blue-600 hover:to-cyan-500",
    },
    {
      icon: <Github className="h-6 w-6 text-white" />,
      title: "GitHub",
      link: "https://github.com/elmarnissi-Soufiane",
      label: "elmarnissi-Soufiane",
      bg: "bg-gray-800",
      hover: "hover:bg-gray-900",
    },
  ]

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contactez-moi</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Intéressé par une collaboration ? N'hésitez pas à me contacter pour discuter de vos projets
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            {contactCards.map((card) => (
              <div
                key={card.title}
                className={`p-6 rounded-xl shadow-lg transform transition duration-300 ${card.bg} ${card.hover} hover:-translate-y-2 hover:scale-105`}
              >
                <CardContent className="space-y-4">
                  <div className="flex items-center space-x-3">
                    {card.icon}
                    <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  </div>
                  <a
                    href={card.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:underline"
                  >
                    {card.label}
                  </a>
                </CardContent>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-to-r from-blue-500 to-cyan-400 shadow-2xl transform transition duration-500 hover:scale-105">
              <CardHeader>
                <CardTitle className="text-white">Envoyez-moi un message</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium mb-2 text-white">
                        Nom complet
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Votre nom"
                        className="input-portfolio"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium mb-2 text-white">
                        Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="votre@email.com"
                        className="input-portfolio"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium mb-2 text-white">
                      Sujet
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Sujet de votre message"
                      className="input-portfolio"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2 text-white">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Décrivez votre projet ou votre demande..."
                      className="textarea-portfolio"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full bg-white text-blue-500 hover:bg-blue-50 transition"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Envoi en cours..." : (
                      <>
                        <Send className="h-4 w-4 mr-2" />
                        Envoyer le message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
