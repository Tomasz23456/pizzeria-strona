export function AboutSection() {
  return (
    <section id="about" className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="mb-6 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
              O nas
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p className="text-pretty">
                Pizzeria Napoli Ostrów to lokalna pizzeria w Ostrowi Mazowieckiej, która od trzech lat
                serwuje prawdziwą pizzę neapolitańską. Stawiamy na proste receptury, cienkie ciasto
                i dobrej jakości składniki.
              </p>
              <p className="text-pretty">
                Naszą pizzę przygotowujemy na świeżo, na oczach klientów, dbając o smak i powtarzalną
                jakość. Inspirujemy się włoską klasyką, ale działamy lokalnie – dla mieszkańców Ostrowi
                i okolic.
              </p>
              <p className="text-pretty">
                Możesz zjeść u nas na miejscu albo zamówić pizzę z dowozem. Bez aplikacji, bez kombinowania –
                wystarczy telefon.
              </p>
              <p className="text-pretty font-semibold text-foreground">
                Prosta pizza. Dobry smak. Lokalna pizzeria.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-lg lg:aspect-[3/4]">
            <img
              src="/italian-restaurant-family-chef-traditional-cooking.jpg"
              alt="Pizzeria Napoli Ostrów – wnętrze lokalu"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
