import { Link } from "react-router-dom";
import { Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold tracking-wider mb-4">
              <span className="text-primary">I</span>NF<span className="text-primary">I</span>N<span className="text-primary">I</span>TY
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              The ultimate destination for luxury beauty and wellness in Rajahmundry. Experience professional care with state-of-the-art facilities on the 1st Floor.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram size={14} />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter size={14} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold tracking-wider mb-4 text-sm uppercase">Navigation</h4>
            <div className="flex flex-col gap-2">
              {["Home", "Services", "Gallery", "Book Now"].map((item) => (
                <Link key={item} to={item === "Home" ? "/" : `/${item.toLowerCase().replace(" ", "-")}`} className="text-muted-foreground text-sm hover:text-primary transition-colors">
                  {item}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold tracking-wider mb-4 text-sm uppercase">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-2">
                <span className="text-primary">📍</span> 1st Floor, Main Road, Rajahmundry, AP
              </p>
              <p className="flex items-center gap-2">
                <span className="text-primary">📞</span> 9174792222
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
          <p>© 2024 Infinity Men & Women's Beauty Salon & Spa. All rights reserved.</p>
          <div className="flex gap-4 mt-2 md:mt-0">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-primary">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
