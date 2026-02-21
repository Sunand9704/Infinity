import { Scissors, Heart, Sparkles, Users, Star, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import BookingForm from "@/components/BookingForm";

const services = [
  {
    icon: <Scissors className="text-primary" size={28} />,
    title: "Hair Styling",
    desc: "Expert cutting, coloring, and styling for both men and women. We specialize in professional hair straightening and modern trends.",
    items: ["Precision Haircuts", "Permanent Straightening", "Hair Coloring & Highlights"],
  },
  {
    icon: <Heart className="text-primary" size={28} />,
    title: "Beauty Treatments",
    desc: "Rejuvenating facials, skincare treatments, and professional makeup services designed to make you glow.",
    items: ["Organic Facials", "Bridal Makeup", "Children's Beauty Care"],
  },
  {
    icon: <Sparkles className="text-primary" size={28} />,
    title: "Spa & Wellness",
    desc: "Escape the stress of daily life with our soothing massages and luxury body treatments in a tranquil atmosphere.",
    items: ["Deep Tissue Massage", "Body Polishing", "Aromatherapy"],
  },
];

const whyChoose = [
  { icon: <Users size={20} />, title: "Unisex Services", desc: "Complete range of beauty and styling solutions for both men and women." },
  { icon: <Star size={20} />, title: "Expert Specialists", desc: "Our team specializes in advanced hair straightening and modern beauty trends." },
  { icon: <ShieldCheck size={20} />, title: "Children's Care", desc: "Dedicated grooming and beauty services tailored for your little ones." },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background z-10" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1920')] bg-cover bg-center opacity-30" />
        <div className="relative z-20 px-4">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-2">Beauty & Wellness</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-4">
            <span className="text-primary">I</span>NF<span className="text-primary">I</span>N<span className="text-primary">I</span>TY
          </h1>
          <p className="text-muted-foreground max-w-lg mx-auto mb-8 text-sm leading-relaxed">
            Experience the ultimate luxury at Rajahmundry's premier Men & Women's Beauty Salon & Spa. Located conveniently on the 1st Floor.
          </p>
          <div className="flex gap-4 justify-center">
            <Button className="rounded-full px-8 uppercase tracking-wider text-sm">Book Appointment</Button>
            <Button variant="outline" className="rounded-full px-8 uppercase tracking-wider text-sm border-foreground/30">
              <Link to="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-2">
          Our Premium <span className="text-primary">Services</span>
        </h2>
        <div className="w-12 h-0.5 bg-primary mx-auto mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="bg-card rounded-xl p-8 border border-border hover:border-primary/30 transition-colors">
              <div className="mb-4">{s.icon}</div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wider text-sm">{s.title}</h3>
              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">{s.desc}</p>
              <ul className="space-y-1">
                {s.items.map((item) => (
                  <li key={item} className="text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600"
              alt="Salon interior"
              className="rounded-xl w-full object-cover h-[400px]"
            />
            <div className="absolute bottom-4 left-4 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold">
              1st Floor<br />
              <span className="text-xs font-normal">Premium Location</span>
            </div>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Why Choose <span className="text-primary">Infinity?</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-8 leading-relaxed">
              Infinity Men & Women's Beauty Salon & Spa is Rajahmundry's finest destination for unisex grooming. We combine luxury with expertise to give you an unforgettable experience.
            </p>
            <div className="space-y-6">
              {whyChoose.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                    <p className="text-muted-foreground text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Booking */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold mb-2">
              Get In <span className="text-primary">Touch</span>
            </h2>
            <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
              Ready for a transformation? Book your appointment or visit us at our luxury facility in Rajahmundry.
            </p>
            <div className="flex gap-8 mb-6">
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold"><span className="text-primary">📞</span> Call Us</p>
                <p className="text-muted-foreground text-sm">9174792222</p>
              </div>
              <div>
                <p className="flex items-center gap-2 text-sm font-semibold"><span className="text-primary">📍</span> Visit Us</p>
                <p className="text-muted-foreground text-sm">1st Floor, Rajahmundry</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-[250px] border border-border">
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
          <BookingForm />
        </div>
      </section>
    </div>
  );
};

export default Index;
