import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const menuItems = [
  {
    category: "Pizze klasyczne",
    items: [
      {
        name: "Margherita",
        description: "Sos pomidorowy, mozzarella, świeża bazylia",
        price: "32 zł",
      },
      {
        name: "Salame",
        description: "Sos pomidorowy, mozzarella, salami",
        price: "36 zł",
      },
      {
        name: "Prosciutto",
        description: "Sos pomidorowy, mozzarella, szynka",
        price: "36 zł",
      },
    ],
  },
  {
    category: "Pizze premium",
    items: [
      {
        name: "Diavola",
        description: "Pikantne salami, mozzarella, oliwa chili",
        price: "39 zł",
      },
      {
        name: "Quattro Formaggi",
        description: "Mozzarella, gorgonzola, grana padano, provolone",
        price: "41 zł",
      },
      {
        name: "Napoli Speciale",
        description: "Prosciutto crudo, burrata, rukola",
        price: "44 zł",
      },
      {
        name: "Quattro Formaggi",
        description: "Mozzarella, gorgonzola, grana padano, provolone",
        price: "41 zł",
      },
    ],
  },
]

export function MenuSection() {
  return (
    <section id="menu" className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">Menu</h2>
          <p className="mx-auto max-w-2xl text-muted-foreground md:text-lg">
            Pizze przygotowywane na świeżo, na cienkim cieście
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {menuItems.map((category, index) => (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-2xl">{category.category}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {category.items.map((item, itemIndex) => (
                    <div key={itemIndex} className="border-b pb-4 last:border-0">
                      <div className="flex justify-between">
                        <h3 className="font-semibold">{item.name}</h3>
                        <span className="font-semibold text-red-600">{item.price}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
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
