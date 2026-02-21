import { useState } from "react";
import { Scissors, Droplets, Sparkles, Crown, Baby } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import BookingForm from "@/components/BookingForm";

const categories = [
  { id: "hair", name: "Hair Styling", icon: <Scissors size={16} /> },
  { id: "skin", name: "Skin Care", icon: <Droplets size={16} /> },
  { id: "spa", name: "Spa & Wellness", icon: <Sparkles size={16} /> },
  { id: "bridal", name: "Bridal & Special", icon: <Crown size={16} /> },
  { id: "kids", name: "Kids Grooming", icon: <Baby size={16} /> },
];

const serviceData: Record<string, { name: string; price: string; desc: string; tag: string }[]> = {
  hair: [
    { name: "Hair Straightening", price: "₹4,999+", desc: "Professional straightening for a sleek, smooth, and manageable look that lasts.", tag: "UNISEX" },
    { name: "Keratin Treatment", price: "₹3,499+", desc: "Infuse your hair with protein to eliminate frizz and add incredible shine and softness.", tag: "UNISEX" },
    { name: "Advanced Haircut", price: "₹800+", desc: "Precision cutting by our senior stylists to suit your face shape and personal style.", tag: "UNISEX" },
    { name: "Global Coloring", price: "₹2,499+", desc: "Vibrant, long-lasting colors using premium ammonia-free products for hair health.", tag: "UNISEX" },
  ],
  skin: [
    { name: "HydraFacial", price: "₹3,999", desc: "Medical-grade resurfacing treatment that clears out pores and hydrates your skin.", tag: "SIGNATURE" },
    { name: "De-Tan Treatment", price: "₹1,200", desc: "Effective removal of sun tan and skin brightening using natural enzyme peels.", tag: "MOST POPULAR" },
    { name: "Gold Radiance Facial", price: "₹2,499", desc: "Luxury treatment for special occasions, giving you an instant glow and firm skin.", tag: "LUXURY" },
    { name: "Men's Grooming Facial", price: "₹1,500", desc: "Tailored facial to address common male skin concerns like razor burn and oily T-zones.", tag: "MEN ONLY" },
  ],
  spa: [
    { name: "Full Body Swedish Massage", price: "₹2,199+", desc: "Experience deep relaxation with our classic Swedish massage technique. Perfect for relieving muscle tension and reducing stress.", tag: "60 / 90 MIN" },
    { name: "Body Polishing", price: "₹3,499", desc: "Deep exfoliation and moisturizing treatment that leaves your entire body silky smooth.", tag: "UNISEX" },
  ],
  bridal: [
    { name: "Bridal Makeup Package", price: "₹15,000+", desc: "Complete bridal transformation including HD makeup, hairstyling, and draping.", tag: "PREMIUM" },
    { name: "Pre-Bridal Package", price: "₹8,999+", desc: "4-week comprehensive skin and hair prep for your big day.", tag: "PACKAGE" },
  ],
  kids: [
    { name: "Kids Haircut", price: "₹300+", desc: "Fun and gentle haircuts for children of all ages in a comfortable environment.", tag: "AGES 3-12" },
    { name: "Kids Spa Party", price: "₹1,999+", desc: "Birthday party package with mini facials, nail art, and styling for kids.", tag: "PARTY" },
  ],
};

const Services = () => {
  const [active, setActive] = useState("hair");

  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="py-16 text-center bg-gradient-to-b from-card to-background">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">
          Services & <span className="text-primary">Pricing</span>
        </h1>
        <p className="text-muted-foreground max-w-lg mx-auto text-sm leading-relaxed">
          Explore our wide range of professional beauty and wellness treatments tailored for both men and women. Experience luxury at Rajahmundry's finest salon.
        </p>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
          {/* Sidebar */}
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">Categories</p>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm transition-colors text-left ${
                    active === cat.id ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                  }`}
                >
                  {cat.icon}
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="mt-6 bg-primary/10 border border-primary/20 rounded-lg p-4">
              <p className="font-semibold text-sm mb-1">Ready to Shine?</p>
              <p className="text-xs text-muted-foreground mb-3">Book your slot now and get 10% off on your first visit.</p>
              <Button size="sm" className="rounded-full w-full text-xs">Book Appointment</Button>
            </div>
          </div>

          {/* Services Grid */}
          <div>
            <h2 className="text-2xl font-bold mb-6 capitalize">
              {categories.find((c) => c.id === active)?.name}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {serviceData[active]?.map((s) => (
                <div key={s.name} className="bg-card border border-border rounded-lg p-5 hover:border-primary/30 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-sm">{s.name}</h3>
                    <span className="text-primary font-bold text-sm">{s.price}</span>
                  </div>
                  <p className="text-muted-foreground text-xs leading-relaxed mb-3">{s.desc}</p>
                  <Badge variant="secondary" className="text-[10px] uppercase tracking-wider">
                    {s.tag}
                  </Badge>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Booking CTA */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Experience <span className="text-primary">Infinity</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Ready for your transformation? Our specialists are waiting to provide you with a premium salon experience. Walk in or book your slot online.
            </p>
            <div className="space-y-3">
              <p className="flex items-center gap-2 text-sm"><span className="text-primary">📞</span> <strong>Call for Appointment</strong> +91 9174792222</p>
              <p className="flex items-center gap-2 text-sm"><span className="text-primary">📍</span> <strong>Our Location</strong> 1st Floor, Main Road, Rajahmundry, AP</p>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </div>
  );
};

export default Services;
