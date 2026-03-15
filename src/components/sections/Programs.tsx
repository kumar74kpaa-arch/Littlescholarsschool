
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"

const programs = [
  {
    id: "program-playgroup",
    title: "Playgroup",
    age: "1.5 - 2.5 Years",
    description: "Developing social skills and sensory awareness through supervised play and creative activities."
  },
  {
    id: "program-nursery",
    title: "Nursery",
    age: "2.5 - 3.5 Years",
    description: "Fostering language development and early literacy in a warm, interactive environment."
  },
  {
    id: "program-kg",
    title: "Kindergarten",
    age: "3.5 - 5 Years",
    description: "Preparing little scholars for primary school with a focus on math, science, and structured learning."
  },
  {
    id: "program-tuition",
    title: "Home Tutorials",
    age: "All Ages",
    description: "Personalized academic support and specialized coaching for students of all levels at your doorstep."
  }
]

export default function Programs() {
  return (
    <section id="programs" className="bg-white py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-headline text-3xl font-bold text-primary sm:text-4xl">Our Programs</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Carefully curated curricula designed to meet the developmental needs of children at every stage.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {programs.map((program) => {
            const img = PlaceHolderImages.find(i => i.id === program.id)
            return (
              <Card key={program.id} className="group overflow-hidden transition-all hover:-translate-y-2 hover:shadow-xl">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={img?.imageUrl || "https://picsum.photos/400/300"}
                    alt={program.title}
                    fill
                    className="object-cover transition-transform group-hover:scale-110"
                    data-ai-hint={img?.imageHint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">
                    {program.age}
                  </span>
                </div>
                <CardHeader>
                  <CardTitle className="font-headline text-xl font-bold group-hover:text-primary">
                    {program.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {program.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
