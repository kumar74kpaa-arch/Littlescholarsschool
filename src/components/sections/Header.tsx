
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Phone } from "lucide-react"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-headline text-xl font-bold text-white">
            LS
          </div>
          <span className="hidden font-headline text-xl font-bold text-primary sm:inline-block">
            Little Scholars School
          </span>
        </div>
        <nav className="hidden items-center gap-6 md:flex">
          <Link href="#programs" className="text-sm font-medium transition-colors hover:text-primary">Programs</Link>
          <Link href="#about" className="text-sm font-medium transition-colors hover:text-primary">About Us</Link>
          <Link href="#gallery" className="text-sm font-medium transition-colors hover:text-primary">Gallery</Link>
          <Link href="#activity" className="text-sm font-medium transition-colors hover:text-primary">AI Activities</Link>
          <Link href="#contact" className="text-sm font-medium transition-colors hover:text-primary text-accent">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="hidden lg:flex items-center gap-2 text-primary font-bold" asChild>
            <a href="tel:+919540740386">
              <Phone className="h-4 w-4" />
              95407 40386
            </a>
          </Button>
          <Button variant="outline" className="hidden sm:inline-flex border-primary text-primary hover:bg-primary hover:text-white" asChild>
            <Link href="#contact">Enroll Now</Link>
          </Button>
          <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
            <Link href="#contact">Book Demo</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
