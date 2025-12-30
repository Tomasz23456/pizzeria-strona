export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-bold">Pizzeria Napoli Ostrów</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Lokalna pizzeria w Ostrowi Mazowieckiej. Pizza neapolitańska,
              świeże składniki i szybkie zamówienia telefoniczne.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Kontakt</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>ul. Przykładowa 12</p>
              <p>07-300 Ostrów Mazowiecka</p>
              <p>600 000 000</p>
              <p>kontakt@pizzerianapoliostrow.pl</p>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold">Godziny otwarcia</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Poniedziałek – Czwartek: 12:00 – 22:00</p>
              <p>Piątek – Sobota: 12:00 – 23:00</p>
              <p>Niedziela: 13:00 – 21:00</p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Pizzeria Napoli Ostrów. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  )
}
