
import { ShieldCheck, Users, LineChart } from "lucide-react"

const features = [
  {
    title: "Experienced Faculty",
    description: "Our teachers are passionate educators with years of experience in early childhood development.",
    icon: Users,
    color: "bg-primary/10 text-primary"
  },
  {
    title: "Safe Environment",
    description: "CCTV monitored premises with a high teacher-to-child ratio ensuring constant care and safety.",
    icon: ShieldCheck,
    color: "bg-accent/10 text-accent"
  },
  {
    title: "Digital Progress Tracking",
    description: "Real-time updates and digital reports sent to parents through our advanced scholar tracking hub.",
    icon: LineChart,
    color: "bg-secondary/10 text-secondary-foreground"
  }
]

export default function WhyChooseUs() {
  return (
    <section id="about" className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 font-headline text-3xl font-bold text-primary sm:text-4xl">Why Choose Us</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            We go above and beyond to provide a foundation that lasts a lifetime.
          </p>
        </div>
        <div className="grid gap-12 md:grid-cols-3">
          {features.map((feature, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className={`mb-6 flex h-20 w-20 items-center justify-center rounded-2xl ${feature.color} shadow-sm transition-transform hover:scale-110`}>
                <feature.icon className="h-10 w-10" />
              </div>
              <h3 className="mb-3 font-headline text-2xl font-bold">{feature.title}</h3>
              <p className="text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
