import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter, Phone, MapPin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/5 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-serif font-bold tracking-widest mb-6">
              <span className="text-white">I</span>NF<span className="text-primary">I</span>N<span className="text-white">I</span>TY
            </h3>
            <p className="text-white/50 text-sm leading-relaxed mb-8 max-w-xs">
              The ultimate destination for luxury beauty and wellness. Experience professional care with state-of-the-art facilities on the 1st Floor.
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={18} />, label: "Instagram" },
                { icon: <Facebook size={18} />, label: "Facebook" },
                { icon: <Phone size={18} />, label: "WhatsApp" },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/60 hover:bg-primary hover:text-white transition-all duration-300 border border-white/10"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-[0.2em] mb-8 text-[10px] uppercase">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {[
                { name: "Home", path: "/" },
                { name: "Services", path: "/services" },
                { name: "Gallery", path: "/gallery" },
                { name: "About", path: "/about" },
                { name: "Book Now", path: "/services" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-white/50 text-sm hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-primary transition-all duration-300 group-hover:w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-white font-bold tracking-[0.2em] mb-8 text-[10px] uppercase">Location</h4>
            <div className="space-y-6">
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <MapPin size={18} />
                </div>
                <p className="text-white/50 text-sm leading-relaxed">
                  1st Floor, Main Road, Rajahmundry, AP
                </p>
              </div>
              <div className="flex gap-4 group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  <Phone size={18} />
                </div>
                <p className="text-white/50 text-sm">9174792222</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold tracking-[0.2em] mb-8 text-[10px] uppercase">Newsletter</h4>
            <p className="text-white/50 text-sm mb-6">Subscribe to receive updates about our special offers.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 transition-colors"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-primary hover:bg-primary/90 text-white rounded-lg px-4 transition-colors">
                <Mail size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/30 text-[10px] font-medium tracking-wider uppercase">
            © 2024 Infinity Men & Women's Beauty Salon & Spa. All rights reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-white/30 text-[10px] font-medium tracking-wider uppercase hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 text-[10px] font-medium tracking-wider uppercase hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
