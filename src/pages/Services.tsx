import { useState } from "react";
import { Scissors, Droplets, Sparkles, Crown, Baby, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import BookingForm from "@/components/BookingForm";

const categories = [
  { id: "hair", name: "Hair Styling", icon: <Scissors size={18} /> },
  { id: "skin", name: "Skin Care", icon: <Droplets size={18} /> },
  { id: "spa", name: "Spa & Wellness", icon: <Sparkles size={18} /> },
  { id: "bridal", name: "Bridal & Special", icon: <Crown size={18} /> },
  { id: "kids", name: "Kids Grooming", icon: <Baby size={18} /> },
];

const serviceData: Record<string, { name: string; price: string; desc: string; tag: string }[]> = {
  hair: [
    { name: "Hair Straightening", price: "₹4,999+", desc: "Professional permanent straightening for a sleek, smooth, and manageable look that lasts.", tag: "UNISEX" },
    { name: "Keratin Treatment", price: "₹3,499+", desc: "Infuse your hair with protein to eliminate frizz and add incredible shine and softness.", tag: "UNISEX" },
    { name: "Advanced Haircut", price: "₹800+", desc: "Precision cutting by our senior stylists to suit your face shape and personal style.", tag: "UNISEX" },
    { name: "Global Coloring", price: "₹2,499+", desc: "Vibrant, long-lasting colors using premium ammonia-free products for hair health.", tag: "UNISEX" },
  ],
  skin: [
    { name: "HydraFacial", price: "₹3,999", desc: "Medical-grade resurfacing treatment that clears out pores and hydrates your skin.", tag: "SIGNATURE" },
    { name: "De-Tan Treatment", price: "₹1,200", desc: "Effective removal of sun tan and skin brightening using natural enzyme peels.", tag: "MOST POPULAR" },
    { name: "Gold Radiance Facial", price: "₹2,499", desc: "Luxury treatment for special occasions, giving you an instant glow and firm skin.", tag: "LUXURY" },
    { name: "Men's Grooming Facial", price: "₹1,500", desc: "Tailored facial to address common male skin concerns like razor burn and oily T-zones.", tag: "NEW ONLY" },
  ],
  spa: [
    { name: "Full Body Swedish Massage", price: "₹2,199+", desc: "Experience deep relaxation with our classic Swedish massage techniques. Perfect for relieving muscle tension and reducing stress.", tag: "Aromatherapy Oil, Steamed Towels, Calming Music" },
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
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-16 text-center border-b border-white/5">
        <h1 className="text-4xl md:text-6xl font-serif mb-4 tracking-wider">
          SERVICES & <span className="text-primary italic">PRICING</span>
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-sm md:text-base leading-relaxed px-4">
          Explore our wide range of professional beauty and wellness treatments tailored for both men and women. Experience luxury at Rajahmundry's finest salon.
        </p>
      </section>

      <section className="container mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <div className="w-full md:w-64 shrink-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-6 font-bold">Categories</p>
            <div className="space-y-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`w-full flex items-center justify-between px-6 py-4 rounded-xl text-sm transition-all duration-300 group ${active === cat.id
                      ? "bg-primary text-white shadow-lg shadow-primary/20"
                      : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  <div className="flex items-center gap-3">
                    {cat.icon}
                    <span className="font-medium">{cat.name}</span>
                  </div>
                  <ChevronRight size={14} className={`transition-transform duration-300 ${active === cat.id ? "rotate-90" : "group-hover:translate-x-1"}`} />
                </button>
              ))}
            </div>

            <div className="relative group overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-6 md:sticky md:top-32">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl -mr-16 -mt-16 group-hover:bg-primary/20 transition-all duration-500" />
              <p className="text-lg font-serif mb-2 relative z-10">Ready to Shine?</p>
              <p className="text-xs text-muted-foreground mb-6 leading-relaxed relative z-10">Book your slot now and get 10% off on your first visit.</p>
              <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-6 font-bold uppercase tracking-widest text-[10px] relative z-10">
                Book Appointment
              </Button>
            </div>
          </div>

          {/* Content Area */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-10">
              <h2 className="text-3xl font-serif tracking-wide uppercase">{categories.find(c => c.id === active)?.name}</h2>
              <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {serviceData[active]?.map((s, index) => (
                <div
                  key={s.name}
                  className="group bg-[#111111] border border-white/5 rounded-2xl p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">{s.name}</h3>
                    <span className="text-primary font-bold text-lg">{s.price}</span>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 h-12 overflow-hidden line-clamp-2">{s.desc}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{s.tag}</span>
                  </div>
                </div>
              ))}
            </div>

            {active === "hair" && (
              <div className="mt-12 rounded-3xl overflow-hidden h-[300px] md:h-[450px] relative group">
                <img
                  src="https://images.unsplash.com/photo-1560869713-7d0a29430803?w=1200&q=80"
                  alt="Professional Hair Styling"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
              </div>
            )}

            {active === "spa" && (
              <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#111111] border border-white/5 rounded-2xl overflow-hidden flex flex-col md:flex-row col-span-1 md:col-span-2">
                  <div className="md:w-1/3 aspect-[4/3] md:aspect-auto relative">
                    <img
                      src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80"
                      alt="Spa treatment"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-8 md:w-2/3 flex flex-col justify-center">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold text-white uppercase tracking-tight">Full Body Swedish Massage</h3>
                      <span className="text-primary font-bold text-xl">₹2,199+</span>
                    </div>
                    <p className="text-primary text-xs font-bold mb-4 uppercase tracking-widest">60 Minutes / 90 Minutes</p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-6">Experience deep relaxation with our classic Swedish massage techniques. Perfect for relieving muscle tension and reducing stress.</p>
                    <div className="flex flex-wrap gap-2">
                      {["Aromatherapy Oil", "Steamed Towels", "Calming Music"].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-white/60 uppercase font-medium">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Experience Infinity / Booking Section */}
      <section className="py-24 border-t border-white/5 bg-[#0a0a0a]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 tracking-wide leading-tight uppercase">
                EXPERIENCE <span className="text-primary italic">INFINITY</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed max-w-lg">
                Ready for your transformation? Our specialists are waiting to provide you with a premium salon experience. Walk in or book your slot online.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shadow-primary/5">
                    <ChevronRight size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Call for Appointment</p>
                    <p className="text-muted-foreground">+91 9174792222</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg shadow-primary/5">
                    <ChevronRight size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-white uppercase tracking-wider text-sm mb-1">Our Location</p>
                    <p className="text-muted-foreground text-sm">1st Floor, Main Road, Rajahmundry, AP</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#111111] p-8 md:p-12 rounded-[2rem] border border-white/5 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
              <BookingForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
