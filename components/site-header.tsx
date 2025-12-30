"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Phone } from "lucide-react"

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between md:h-20">
          <button
            onClick={() => scrollToSection("hero")}
            className="text-xl font-bold tracking-tight text-foreground md:text-2xl"
          >
            Pizzeria Napoli Ostrów
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 md:flex">
            <button
              onClick={() => scrollToSection("menu")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Menu
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              O nas
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Zdjęcia
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
            >
              Kontakt
            </button>
            <Button
              onClick={() => scrollToSection("contact")}
              className="rounded-full px-6 bg-red-600 hover:bg-red-700"
            >
              <Phone className="mr-2 h-4 w-4" />
              Zadzwoń i zamów
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden" aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="flex flex-col gap-4 border-t border-border py-4 md:hidden">
            <button onClick={() => scrollToSection("menu")} className="text-left text-sm font-medium">
              Menu
            </button>
            <button onClick={() => scrollToSection("about")} className="text-left text-sm font-medium">
              O nas
            </button>
            <button onClick={() => scrollToSection("gallery")} className="text-left text-sm font-medium">
              Zdjęcia
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-left text-sm font-medium">
              Kontakt
            </button>
            <Button onClick={() => scrollToSection("contact")} className="rounded-full bg-red-600 hover:bg-red-700">
              Zadzwoń i zamów pizzę
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
