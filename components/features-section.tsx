import { Flame, Clock, Heart, Phone } from "lucide-react"

const features = [
  {
    icon: Flame,
    title: "Pizza neapolitańska",
    description:
      "Cienkie, elastyczne ciasto, wysoka temperatura pieca i klasyczne włoskie receptury",
  },
  {
    icon: Clock,
    title: "Na świeżo",
    description:
      "Przygotowujemy pizzę na bieżąco, z dbałością o każdy składnik",
  },
  {
    icon: Heart,
    title: "Lokalna pizzeria",
    description:
      "Działamy w Ostrowi Mazowieckiej – znamy naszych klientów i robimy pizzę z pasją",
  },
  {
    icon: Phone,
    title: "Szybkie zamówienie",
    description:
      "Jedno połączenie i pizza jest w drodze. Bez aplikacji i zbędnych formalności",
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Dlaczego Pizzeria Napoli?
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
            Prosto, uczciwie i z myślą o smaku
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white">
                  <Icon className="h-8 w-8" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
