import { Scissors, Heart, Sparkles, Users, Star, ShieldCheck, ChevronRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BookingForm from "@/components/BookingForm";

const services = [
  {
    icon: <Scissors className="text-primary" size={32} />,
    title: "Hair Styling",
    desc: "Expert cutting, coloring, and styling for both men and women. We specialize in professional hair straightening.",
    items: ["Precision Haircuts", "Permanent Straightening", "Hair Coloring & Highlights"],
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=600&q=80"
  },
  {
    icon: <Heart className="text-primary" size={32} />,
    title: "Beauty Treatments",
    desc: "Rejuvenating facials, skincare treatments, and professional makeup services designed to make you glow.",
    items: ["Organic Facials", "Bridal Makeup", "Children's Beauty Care"],
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80"
  },
  {
    icon: <Sparkles className="text-primary" size={32} />,
    title: "Spa & Wellness",
    desc: "Escape the stress of daily life with our soothing massages and luxury body treatments in a tranquil atmosphere.",
    items: ["Deep Tissue Massage", "Body Polishing", "Aromatherapy"],
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&q=80"
  },
];

const whyChoose = [
  { icon: <Users size={24} />, title: "Unisex Services", desc: "Complete range of beauty and styling solutions for both men and women." },
  { icon: <Star size={24} />, title: "Expert Specialists", desc: "Our team specializes in advanced hair straightening and modern beauty trends." },
  { icon: <ShieldCheck size={24} />, title: "Children's Care", desc: "Dedicated grooming and beauty services tailored for your little ones." },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920&q=80')] bg-cover bg-center scale-110 animate-pulse-slow opacity-50" />

        <div className="relative z-20 px-4 text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-primary">Luxury Beauty & Wellness</span>
          </div>

          <h1 className="text-5xl md:text-8xl font-serif mb-8 tracking-widest leading-tight uppercase animate-fade-up">
            <span className="text-white">I</span>NF<span className="text-primary italic">I</span>N<span className="text-white">I</span>TY
          </h1>

          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light px-4 animate-fade-up delay-200">
            Experience the ultimate luxury at Rajahmundry's premier Men & Women's Beauty Salon & Spa. Elevating beauty to an art form.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-fade-up delay-300">
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-8 text-xs font-bold uppercase tracking-widest shadow-2xl shadow-primary/20 group">
              Book Appointment <ChevronRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/5 rounded-full px-12 py-8 text-xs font-bold uppercase tracking-widest gap-3">
              <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center"><Play size={12} fill="white" /></span>
              View Services
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3 animate-bounce">
          <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
          <span className="text-[8px] uppercase tracking-widest text-white/30 font-bold">Scroll</span>
        </div>
      </section>

      {/* Services Showcase */}
      <section className="py-32 container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-serif mb-6 tracking-wide uppercase">
              OUR PREMIUM <span className="text-primary italic">SERVICES</span>
            </h2>
            <p className="text-white/40 text-sm md:text-base leading-relaxed">
              Discover a comprehensive range of beauty and wellness treatments designed to rejuvenate your body and spirit.
            </p>
          </div>
          <Link to="/services" className="text-primary text-xs font-bold uppercase tracking-widest flex items-center gap-2 group border-b border-primary/20 pb-2">
            Explore All <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {services.map((s, i) => (
            <div key={s.title} className="group relative rounded-[2rem] overflow-hidden bg-[#111111] border border-white/5 hover:border-primary/30 transition-all duration-500 shadow-xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 group-hover:rotate-2" />
              </div>
              <div className="p-10">
                <div className="mb-6 w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary transition-all duration-500 group-hover:text-white">
                  {s.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4 uppercase tracking-wide group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="text-white/40 text-sm mb-8 leading-relaxed line-clamp-2">{s.desc}</p>
                <ul className="space-y-3">
                  {s.items.map((item) => (
                    <li key={item} className="text-xs flex items-center gap-3 text-white/60 group-hover:text-white/80 transition-colors">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience / Why Choose Section */}
      <section className="py-32 bg-[#0a0a0a] border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 blur-[150px] -mr-64 -mt-64 rounded-full" />

        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
          <div className="relative">
            <div className="absolute -inset-4 bg-primary/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                alt="Salon interior"
                className="w-full object-cover h-[500px] md:h-[650px] transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute bottom-10 left-10 p-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl max-w-xs">
                <p className="font-serif text-3xl text-white mb-2">1st Floor</p>
                <p className="text-primary text-[10px] font-bold uppercase tracking-widest">Premium Luxury Location</p>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 tracking-wide leading-tight uppercase">
              WHY CHOOSE <br />
              <span className="text-primary italic">INFINITY?</span>
            </h2>
            <p className="text-white/40 text-lg mb-12 leading-relaxed max-w-xl">
              Infinity Men & Women's Beauty Salon & Spa is Rajahmundry's finest destination for unisex grooming. We combine luxury with expertise to give you an unforgettable experience.
            </p>

            <div className="space-y-10">
              {whyChoose.map((item) => (
                <div key={item.title} className="flex gap-8 group">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-lg">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 uppercase tracking-wide group-hover:text-primary transition-colors">{item.title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <Button className="mt-16 bg-transparent border border-white/10 hover:border-primary text-white hover:bg-primary rounded-full px-12 py-7 text-xs font-bold uppercase tracking-widest transition-all duration-300">
              Learn More About Us
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA / Contact */}
      <section className="py-32 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 tracking-wide uppercase">
              GET IN <span className="text-primary italic">TOUCH</span>
            </h2>
            <p className="text-white/40 text-lg mb-12 leading-relaxed max-w-md">
              Ready for a transformation? Book your appointment or visit us at our luxury facility in Rajahmundry.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-12">
              <div>
                <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest mb-3"><span className="text-primary">📞</span> Call Us</p>
                <p className="text-white text-xl font-serif tracking-wide">9174792222</p>
              </div>
              <div>
                <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-widest mb-3"><span className="text-primary">📍</span> Visit Us</p>
                <p className="text-white text-sm leading-relaxed">1st Floor, Main Road, Rajahmundry, AP</p>
              </div>
            </div>

            <div className="rounded-[2.5rem] overflow-hidden h-[350px] border border-white/10 shadow-2xl group grayscale hover:grayscale-0 transition-all duration-700">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.123!2d81.804!3d16.981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTbCsDU4JzUxLjYiTiA4McKwNDgnMTQuNCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                title="Location"
              />
            </div>
          </div>

          <div className="lg:mt-10 bg-[#111111] p-10 md:p-16 rounded-[3rem] border border-white/5 relative shadow-2xl">
            <div className="absolute top-0 right-0 w-40 h-40 bg-primary/10 blur-[80px] rounded-full" />
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
