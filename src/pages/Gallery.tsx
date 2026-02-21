import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendarDays, Phone } from "lucide-react";

const filters = ["All Work", "Hair Transformations", "Bridal Makeup", "Interior & Ambiance", "Kids Grooming"];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400", category: "Hair Transformations", alt: "Hair styling" },
  { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400", category: "Interior & Ambiance", alt: "Salon interior" },
  { src: "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=400", category: "Hair Transformations", alt: "Hair coloring" },
  { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=400", category: "Bridal Makeup", alt: "Bridal look" },
  { src: "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?w=400", category: "Interior & Ambiance", alt: "Spa area" },
  { src: "https://images.unsplash.com/photo-1562322140-8baeececf3df?w=400", category: "Hair Transformations", alt: "Hair treatment" },
  { src: "https://images.unsplash.com/photo-1521590832167-7f023f3e5632?w=400", category: "Bridal Makeup", alt: "Makeup session" },
  { src: "https://images.unsplash.com/photo-1633681926022-84c23e8cb2d6?w=400", category: "Kids Grooming", alt: "Kids haircut" },
];

const Gallery = () => {
  const [activeFilter, setActiveFilter] = useState("All Work");

  const filtered = activeFilter === "All Work"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="py-16 text-center bg-gradient-to-b from-card to-background">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Gallery & <span className="text-primary">Work Portfolio</span>
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
          Explore our curated collection of transformations and specialized services. From bridal perfection to professional grooming, see why we are Rajahmundry's preferred luxury salon.
        </p>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 rounded-full text-sm transition-colors border ${
                activeFilter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "border-border hover:border-primary/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="columns-1 sm:columns-2 md:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <div key={i} className="break-inside-avoid rounded-xl overflow-hidden group">
              <img
                src={img.src}
                alt={img.alt}
                className="w-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center">
        <h2 className="text-3xl font-bold mb-3">
          Get Your Look <span className="text-primary">Today</span>
        </h2>
        <p className="text-muted-foreground text-sm mb-8 max-w-md mx-auto">
          Don't just admire it, experience it for yourself. Book your preferred slot at Infinity Salon & Spa.
        </p>
        <div className="flex gap-4 justify-center">
          <Button className="rounded-full px-8 uppercase tracking-wider text-sm gap-2">
            <CalendarDays size={16} /> Book Appointment
          </Button>
          <Button variant="outline" className="rounded-full px-8 text-sm gap-2 border-foreground/30">
            <Phone size={16} /> 9174792222
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
