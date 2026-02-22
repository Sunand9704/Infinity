import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays, Phone, ExternalLink } from "lucide-react";

const filters = ["All Work", "Hair Transformations", "Bridal Makeup", "Interior & Ambiance", "Kids Grooming"];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=800&q=80", category: "Hair Transformations", alt: "Hair styling" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80", category: "Interior & Ambiance", alt: "Salon interior" },
  { src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=800&q=80", category: "Hair Transformations", alt: "Hair coloring" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=800&q=80", category: "Bridal Makeup", alt: "Bridal look" },
  { src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=800&q=80", category: "Interior & Ambiance", alt: "Spa area" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=800&q=80", category: "Hair Transformations", alt: "Hair treatment" },
  { src: "https://images.unsplash.com/photo-1521590832167-7f023f3e5632?w=800&q=80", category: "Bridal Makeup", alt: "Makeup session" },
  { src: "https://images.unsplash.com/photo-1512611583053-34636979e4bb?w=800&q=80", category: "Kids Grooming", alt: "Kids haircut" },
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=800&q=80", category: "Hair Transformations", alt: "Styling session" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All Work");

  const filtered = activeFilter === "All Work"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-16 text-center border-b border-white/5">
        <h1 className="text-4xl md:text-6xl font-serif mb-6 tracking-wider uppercase">
          GALLERY & <span className="text-primary italic">WORK PORTFOLIO</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed px-4">
          Explore our curated collection of transformations and specialized services. From bridal perfection to professional grooming, see why we are Rajahmundry's preferred luxury salon.
        </p>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-wrap gap-3 justify-center mb-16">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-8 py-3 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest transition-all duration-300 border ${activeFilter === f
                  ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                  : "bg-white/5 border-white/10 text-white/60 hover:border-white/30 hover:text-white"
                }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((img, i) => (
            <div
              key={i}
              className="group relative aspect-[4/5] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-primary text-[10px] uppercase font-bold tracking-[0.2em] mb-2">{img.category}</span>
                <h3 className="text-xl font-serif text-white">{img.alt}</h3>
                <div className="mt-4 w-10 h-1 bg-primary transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 border-t border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-serif mb-6 tracking-wide uppercase">
            GET YOUR LOOK <span className="text-primary italic">TODAY</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-xl mx-auto leading-relaxed px-4">
            Don't just admire it, experience it for yourself. Book your preferred slot at Infinity Salon & Spa.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-7 text-xs font-bold uppercase tracking-widest gap-2 shadow-xl shadow-primary/20">
              <CalendarDays size={18} /> Book Appointment
            </Button>
            <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/5 rounded-full px-12 py-7 text-xs font-bold uppercase tracking-widest gap-2">
              <Phone size={18} /> 9174792222
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
