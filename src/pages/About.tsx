import { Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const team = [
  { name: "Rajesh Kumar", role: "Master Stylist", color: "bg-orange-200" },
  { name: "Priya Sharma", role: "Beauty Expert", color: "bg-teal-200" },
  { name: "Anil Varma", role: "Spa Therapist", color: "bg-teal-300" },
  { name: "Deepika R.", role: "Bridal Makeup Artist", color: "bg-teal-200" },
];

const About = () => {
  return (
    <div className="min-h-screen pt-16">
      {/* Hero */}
      <section className="py-16 text-center bg-gradient-to-b from-card to-background">
        <h1 className="text-4xl md:text-5xl font-bold mb-2">Our Story</h1>
        <p className="text-primary text-sm tracking-[0.3em] uppercase">Infinity Salon & Spa</p>
      </section>

      {/* About Content */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600"
              alt="Salon"
              className="rounded-xl w-full h-[450px] object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-background/90 to-transparent p-6 rounded-b-xl">
              <p className="font-bold text-sm">SALON SERVICE</p>
              <p className="text-xs text-muted-foreground">Premium Beauty & Wellness</p>
            </div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Serving Rajahmundry with Excellence Since 2015
            </h2>
            <div className="w-12 h-0.5 bg-primary mb-6" />
            <blockquote className="italic text-muted-foreground text-sm mb-6 border-l-2 border-primary pl-4">
              "Beauty is not just about appearances; it's about how you feel on the inside. Our mission has always been to provide a sanctuary where style meets relaxation."
            </blockquote>
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              Infinity Men & Women's Beauty Salon & Spa began as a vision to bring world-class grooming and wellness services to the heart of Rajahmundry. Located prominently on the 1st floor, we have grown from a small studio to a premier full-service destination for the modern individual.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Our journey has been defined by a commitment to quality, hygiene, and personalized care. Whether it's the precision of our hair straightening services or the tranquility of our spa treatments, every detail is designed to exceed expectations.
            </p>
            <div className="flex gap-8">
              <div>
                <p className="text-3xl font-bold text-primary">10K+</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Happy Clients</p>
              </div>
              <div className="border-l border-border pl-8">
                <p className="text-3xl font-bold text-primary">09</p>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">Years Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-2">Meet Our Specialists</h2>
          <p className="text-muted-foreground text-sm mb-2 max-w-md mx-auto">
            Our team of certified experts is dedicated to bringing out your best self through craft and care.
          </p>
          <div className="w-12 h-0.5 bg-primary mx-auto mb-12" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {team.map((member) => (
              <div key={member.name} className="text-center">
                <div className={`w-24 h-24 rounded-full mx-auto mb-4 ${member.color} flex items-center justify-center`}>
                  <span className="text-3xl">💇</span>
                </div>
                <h4 className="font-bold text-sm">{member.name}</h4>
                <p className="text-primary text-xs uppercase tracking-wider">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy */}
      <section className="py-20 text-center">
        <Award className="mx-auto text-primary mb-4" size={32} />
        <h2 className="text-3xl font-bold mb-4">
          A Legacy of Luxury in Rajahmundry
        </h2>
        <p className="text-muted-foreground text-sm max-w-lg mx-auto mb-8 leading-relaxed">
          For nearly a decade, Infinity has been a staple of the Rajahmundry community. We pride ourselves on being the first choice for families, offering dedicated services for men, women, and children alike.
        </p>
        <Button className="rounded-full px-8 uppercase tracking-wider text-sm" asChild>
          <Link to="/services">Experience Infinity</Link>
        </Button>
      </section>
    </div>
  );
};

export default About;
