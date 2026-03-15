import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlaceHolderImages } from "@/app/lib/placeholder-images"

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-preschool')

  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      <div className="bg-pattern absolute inset-0 -z-10" />
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div className="inline-block rounded-full bg-secondary/20 px-4 py-1.5 text-sm font-bold text-primary ring-1 ring-inset ring-secondary/20">
              Welcome to Little Scholars School
            </div>
            <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
              Nurturing <span className="text-primary">Curiosity</span>,<br />
              Building <span className="text-accent">Bright Futures</span>
            </h1>
            <h2 className="sr-only">Little Scholars School</h2>
            <p className="mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0">
              Where playful learning meets professional excellence. Little Scholars Preschool & Tutorials offers a safe and engaging environment for your little ones to grow, learn, and excel.
            </p>
            <div className="flex flex-col items-center gap-4 pt-4 sm:flex-row sm:justify-center lg:justify-start">
              <Button size="lg" className="h-14 px-8 text-lg font-bold shadow-lg shadow-primary/20 transition-transform hover:scale-105" asChild>
                <Link href="#contact">Enroll Your Child Now</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 border-2 border-accent px-8 text-lg font-bold text-accent hover:bg-accent hover:text-white transition-transform hover:scale-105" asChild>
                <Link href="#contact">Book a Demo Class</Link>
              </Button>
            </div>
          </div>
          <div className="relative flex-1">
            <div className="relative z-10 overflow-hidden rounded-[2.5rem] shadow-2xl shadow-primary/30 ring-8 ring-white">
              <Image
                src={heroImage?.imageUrl || "https://picsum.photos/seed/preschool/800/600"}
                alt={heroImage?.description || "Happy kids"}
                width={800}
                height={600}
                className="aspect-[4/3] object-cover"
                data-ai-hint="preschool kids"
              />
            </div>
            {/* Playful shapes */}
            <div className="absolute -bottom-6 -left-6 -z-10 h-32 w-32 rounded-full bg-secondary opacity-50 blur-2xl" />
            <div className="absolute -right-6 -top-6 -z-10 h-32 w-32 rounded-full bg-accent opacity-30 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  )
}
