"use client"

import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Dark mode effect
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  const navItems = [
    { href: "#accueil", label: "Accueil" },
    { href: "#competences", label: "Compétences" },
    { href: "#experience", label: "Expérience" },
    { href: "#projets", label: "Projets" },
    { href: "#formation", label: "Formation" },
    { href: "#contact", label: "Contact" },
  ]

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
        ? "bg-background/95 backdrop-blur-sm shadow-lg"
        : "bg-transparent"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo / Nom */}
          <div
            className={`text-xl font-bold transition-colors duration-200 ${scrolled ? "text-primary" : "text-white"
              }`}
          >
            Elmarnissi Soufiane
          </div>

          {/* Desktop Navigation + Toggle Dark Mode */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`transition-colors duration-200 hover:text-primary ${scrolled ? "text-primary" : "text-white"
                  }`}
              >
                {item.label}
              </a>
            ))}

            {/* Toggle Dark/Light Mode */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full hover:bg-primary/20 transition-colors"
            >
              {darkMode ? (
                <Sun className="h-5 w-5 text-yellow-400" />
              ) : (
                <Moon className="h-5 w-5 text-gray-800" />
              )}
            </button>
          </div>

          {/* Mobile Navigation Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Navigation Menu */}
        {isOpen && (
          <div className="md:hidden bg-background border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`block px-3 py-2 transition-colors duration-200 hover:text-primary ${scrolled ? "text-primary" : "text-white"
                    }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}

              {/* Dark Mode Toggle Mobile */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center px-3 py-2 space-x-2 rounded hover:bg-primary/20 transition-colors w-full"
              >
                {darkMode ? (
                  <Sun className="h-5 w-5 text-yellow-400" />
                ) : (
                  <Moon className="h-5 w-5 text-gray-800" />
                )}
                <span>{darkMode ? "Mode clair" : "Mode sombre"}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
