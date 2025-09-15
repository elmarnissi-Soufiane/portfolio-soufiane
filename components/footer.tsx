"use client"
import { Mail, Linkedin, Github } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <p className="text-sm">
            © {new Date().getFullYear()} Elmarnissi Soufiane. Tous droits réservés.
          </p>

          {/* Icônes sociales */}
          <div className="flex justify-center space-x-6">
            <a
              href="mailto:soufiane1997elmarnissi@gmail.com"
              className="hover:text-accent transition-colors"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com/in/Elmarnissi.Soufiane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://github.com/elmarnissi-Soufiane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>

        </div>
      </div>
    </footer>
  )
}
