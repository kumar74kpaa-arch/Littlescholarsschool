
import Header from "@/components/sections/Header"
import Hero from "@/components/sections/Hero"
import Programs from "@/components/sections/Programs"
import WhyChooseUs from "@/components/sections/WhyChooseUs"
import Gallery from "@/components/sections/Gallery"
import ActivitySuggestor from "@/components/sections/ActivitySuggestor"
import ContactForm from "@/components/sections/ContactForm"
import LocationMap from "@/components/sections/LocationMap"
import Footer from "@/components/sections/Footer"
import Chatbot from "@/components/sections/Chatbot"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyChooseUs />
        <Programs />
        <ActivitySuggestor />
        <Gallery />
        <ContactForm />
        <LocationMap />
      </main>
      <Footer />
      <Chatbot />
    </div>
  )
}
