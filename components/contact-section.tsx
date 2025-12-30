import { Button } from "@/components/ui/button"
import { Phone, Clock, MapPin } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
            Zamów pizzę lub odwiedź nas
          </h2>
          <p className="mb-12 text-pretty text-lg text-muted-foreground md:text-xl">
            Najszybciej zamówisz telefonicznie. Przyjmujemy zamówienia na miejscu oraz z dowozem
            na terenie Ostrowi Mazowieckiej i okolic.
          </p>

          <div className="mb-12">
            <Button size="lg" className="rounded-full px-12 text-lg bg-red-600 hover:bg-red-700">
              Zadzwoń i zamów pizzę
            </Button>
          </div>

          <div className="grid gap-8 text-left sm:grid-cols-3">
            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10">
                <Phone className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="mb-2 font-semibold">Telefon</h3>
              <p className="text-sm text-muted-foreground">600 000 000</p>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10">
                <Clock className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="mb-2 font-semibold">Godziny otwarcia</h3>
              <p className="text-sm text-muted-foreground">
                Pon–Czw: 12:00 – 22:00
                <br />
                Pt–Sob: 12:00 – 23:00
                <br />
                Niedziela: 13:00 – 21:00
              </p>
            </div>

            <div className="flex flex-col items-center text-center sm:items-start sm:text-left">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-600/10">
                <MapPin className="h-6 w-6 text-red-600" />
              </div>
              <h3 className="mb-2 font-semibold">Adres</h3>
              <p className="text-sm text-muted-foreground">
                ul. Przykładowa 12
                <br />
                07-300 Ostrów Mazowiecka
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
