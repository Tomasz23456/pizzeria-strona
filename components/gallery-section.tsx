export function GallerySection() {
  const images = [
    {
      url: "/authentic-italian-pizza-margherita-wood-fired.jpg",
      alt: "Wood-fired pizza",
    },
    {
      url: "/fresh-pasta-carbonara-italian-cuisine.jpg",
      alt: "Fresh pasta dishes",
    },
    {
      url: "/italian-restaurant-cozy-interior-dining-room.jpg",
      alt: "Restaurant interior",
    },
    {
      url: "/italian-chef-cooking-restaurant-kitchen.jpg",
      alt: "Chef preparing dishes",
    },
    {
      url: "/italian-antipasto-bruschetta-appetizer.jpg",
      alt: "Appetizers",
    },
    {
      url: "/tiramisu-italian-dessert-elegant-plating.jpg",
      alt: "Desserts",
    },
  ]

  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">Galeria</h2>
          <p className="mx-auto max-w-2xl text-pretty text-muted-foreground md:text-lg">
           Rzuć okiem na nasze kulinarne kreacje i świetny klimat
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <div key={index} className="group relative aspect-[4/3] overflow-hidden rounded-lg">
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.alt}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-foreground/0 transition-colors duration-300 group-hover:bg-foreground/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
