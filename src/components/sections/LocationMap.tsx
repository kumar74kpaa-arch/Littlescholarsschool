
export default function LocationMap() {
  return (
    <section className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-headline text-3xl font-bold text-primary sm:text-4xl">Our Location</h2>
          <p className="text-lg text-muted-foreground">Find us at the heart of Vishwakarma Colony, Delhi.</p>
        </div>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-white p-2 shadow-xl ring-8 ring-white">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14022.955462550186!2d77.29528751508215!3d28.517523789643485!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce6851d7e2687%3A0x1d59828e1d5a7d6e!2sVishwakarma%20Colony%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1715600000000!5m2!1sen!2sin" 
            width="100%" 
            height="450" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="rounded-[2rem]"
          ></iframe>
        </div>
      </div>
    </section>
  )
}
