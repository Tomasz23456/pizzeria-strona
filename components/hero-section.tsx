"use client"

import { Button } from "@/components/ui/button"
import { ChevronDown, Phone } from "lucide-react"

export function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section
      id="hero"
      className="relative flex min-h-[85vh] items-center justify-center overflow-hidden md:min-h-[90vh]"
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/rustic-italian-restaurant-wood-fired-pizza-oven-co.jpg"
          alt="Pizza neapolitańska"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
        <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl">
          Prawdziwa pizza neapolitańska w Ostrowi Mazowieckiej
        </h1>
        <p className="mb-8 text-pretty text-lg text-white/90 md:text-xl">
          Cienkie ciasto, świeże składniki i smak, do którego chce się wracać
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg" className="rounded-full px-8 bg-red-600 hover:bg-red-700">
            <Phone className="mr-2 h-5 w-5" />
            Zadzwoń i zamów
          </Button>
          <Button
            size="lg"
            variant="secondary"
            className="rounded-full bg-white px-8 text-foreground hover:bg-white/90"
            onClick={() => scrollToSection("menu")}
          >
            Zobacz menu
          </Button>
        </div>
      </div>

      <button
        onClick={() => scrollToSection("features")}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="h-8 w-8 text-white" />
      </button>
    </section>
  )
}
