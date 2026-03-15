
import Link from "next/link"
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary pt-20 pb-10 text-white">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 border-b border-white/20 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white font-headline text-xl font-bold text-primary">
                LS
              </div>
              <span className="font-headline text-2xl font-bold">Little Scholars School</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Empowering the next generation of leaders through play, exploration, and professional educational support at Little Scholars School.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link 
                href="https://www.instagram.com/little.scholarsschool?igsh=djFteXU5ODZueDNj" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20">
                <Twitter className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-6 font-headline text-xl font-bold">Quick Links</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li><Link href="#programs" className="hover:text-white">Our Programs</Link></li>
              <li><Link href="#about" className="hover:text-white">Why Choose Us</Link></li>
              <li><Link href="#gallery" className="hover:text-white">Photo Gallery</Link></li>
              <li><Link href="#activity" className="hover:text-white">Activity Suggester</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-headline text-xl font-bold">Programs</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li>Playgroup (1.5 - 2.5 yrs)</li>
              <li>Nursery (2.5 - 3.5 yrs)</li>
              <li>Kindergarten (3.5 - 5 yrs)</li>
              <li>Home Tutorials (All Ages)</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 font-headline text-xl font-bold">Contact Info</h4>
            <ul className="space-y-4 text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0" />
                <span>Vishwakarma Colony, Delhi - 110044</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0" />
                <a href="tel:+919540740386" className="hover:text-white">+91 95407 40386</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0" />
                <a href="mailto:hello@littlescholars.com" className="hover:text-white">hello@littlescholars.com</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Little Scholars School. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
