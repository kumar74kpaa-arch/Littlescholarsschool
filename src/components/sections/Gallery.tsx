import Image from "next/image"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"

export default function Gallery() {
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith('gallery-'))

  return (
    <section id="gallery" className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-headline text-3xl font-bold text-primary sm:text-4xl">School Life Gallery</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Glimpses into the joyful learning moments at Little Scholars School.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {galleryImages.map((img, idx) => (
            <div 
              key={img.id} 
              className={`group relative overflow-hidden rounded-2xl shadow-md transition-all hover:shadow-xl ${
                idx === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
            >
              <Image
                src={img.imageUrl}
                alt={img.description}
                width={800}
                height={600}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint={img.imageHint}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center p-4">
                <p className="text-center font-bold text-white text-sm md:text-base">{img.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
