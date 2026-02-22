import { Award, Star, Users, Heart, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const team = [
  { name: "Rajesh Kumar", role: "Master Stylist", image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&q=80" },
  { name: "Priya Sharma", role: "Beauty Expert", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" },
  { name: "Anil Varma", role: "Spa Therapist", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80" },
  { name: "Deepika R.", role: "Bridal Makeup Artist", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&q=80" },
];

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="pt-32 pb-16 text-center border-b border-white/5">
        <h1 className="text-4xl md:text-6xl font-serif mb-4 tracking-wider uppercase">
          OUR <span className="text-primary italic">STORY</span>
        </h1>
        <p className="text-primary text-[10px] md:text-xs font-bold tracking-[0.4em] uppercase">Infinity Salon & Spa</p>
      </section>

      {/* About Content */}
      <section className="container mx-auto px-4 md:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-primary/10 blur-2xl rounded-[3rem] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl transition-transform duration-700 group-hover:scale-[1.02]">
              <img
                src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80"
                alt="Salon"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-10">
                <p className="font-serif text-2xl text-white mb-2">SALON SERVICE</p>
                <p className="text-xs text-primary font-bold tracking-widest uppercase mb-4">Premium Beauty & Wellness</p>
                <div className="w-12 h-0.5 bg-primary" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-3xl md:text-5xl font-serif mb-8 tracking-wide leading-tight uppercase">
              SERVING RAJAHMUNDRY WITH <br />
              <span className="text-primary italic">EXCELLENCE SINCE 2015</span>
            </h2>
            <div className="w-20 h-1 bg-primary mb-10" />
            <blockquote className="italic text-white/70 text-lg md:text-xl mb-10 leading-relaxed font-serif pl-8 border-l-2 border-primary/30">
              "Beauty is not just about appearances; it's about how you feel on the inside. Our mission has always been to provide a sanctuary where style meets relaxation."
            </blockquote>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
              Infinity Men & Women's Beauty Salon & Spa began as a vision to bring world-class grooming and wellness services to the heart of Rajahmundry. Located prominently on the 1st floor, we have grown from a small studio to a premier full-service destination for the modern individual.
            </p>
            <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-12">
              Our journey has been defined by a commitment to quality, hygiene, and personalized care. Whether it's the precision of our hair straightening services or the tranquility of our spa treatments, every detail is designed to exceed expectations.
            </p>

            <div className="grid grid-cols-2 gap-10">
              <div className="group">
                <p className="text-4xl md:text-5xl font-serif text-primary mb-2 group-hover:scale-110 transition-transform duration-300 origin-left">10K+</p>
                <p className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em]">Happy Clients</p>
              </div>
              <div className="group pl-10 border-l border-white/10 uppercase">
                <p className="text-4xl md:text-5xl font-serif text-primary mb-2 group-hover:scale-110 transition-transform duration-300 origin-left">09</p>
                <p className="text-[10px] text-white/60 font-bold uppercase tracking-[0.2em]">Years Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#0a0a0a] border-y border-white/5">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-serif mb-4 tracking-wide uppercase">Meet Our <span className="text-primary italic">Specialists</span></h2>
          <p className="text-muted-foreground text-sm md:text-base mb-16 max-w-2xl mx-auto leading-relaxed">
            Our team of certified experts is dedicated to bringing out your best self through craft and care.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
            {team.map((member) => (
              <div key={member.name} className="group flex flex-col items-center">
                <div className="relative mb-8">
                  <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-48 h-48 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors duration-500">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{member.name}</h4>
                <p className="text-primary text-[10px] font-bold uppercase tracking-[0.3em]">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Legacy Section */}
      <section className="py-32 relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center text-primary mx-auto mb-10 shadow-2xl shadow-primary/20">
            <Award size={32} />
          </div>
          <h2 className="text-4xl md:text-6xl font-serif mb-8 tracking-wide leading-tight uppercase">
            A LEGACY OF LUXURY IN <br />
            <span className="text-primary italic">RAJAHMUNDRY</span>
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl mx-auto leading-relaxed px-4">
            For nearly a decade, Infinity has been a staple of the Rajahmundry community. We pride ourselves on being the first choice for families, offering dedicated services for men, women, and children alike.
          </p>
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-12 py-7 text-sm font-bold uppercase tracking-widest shadow-xl shadow-primary/30" asChild>
            <Link to="/services">Experience Infinity</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
