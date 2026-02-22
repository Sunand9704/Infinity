import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Gallery", path: "/gallery" },
    { name: "About", path: "/about" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-white/5" : "bg-transparent py-2"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="text-2xl md:text-3xl font-bold tracking-widest font-serif flex items-center">
          <span className="text-white">I</span>NF<span className="text-primary">I</span>N<span className="text-white">I</span>TY
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm tracking-widest uppercase transition-all duration-300 relative group truncate px-1 py-1 ${
                location.pathname === link.path ? "text-primary" : "text-white/80 hover:text-white"
              }`}
            >
              {link.name}
              <span className={`absolute bottom-0 left-0 w-full h-[1px] bg-primary transform origin-left transition-transform duration-300 ${location.pathname === link.path ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
            </Link>
          ))}
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 text-xs font-bold uppercase tracking-widest h-11">
            Book Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white p-2" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-0 left-0 w-full h-screen bg-background/98 backdrop-blur-xl z-[-1] transition-all duration-500 ease-in-out ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-2xl font-serif tracking-widest uppercase ${
                location.pathname === link.path ? "text-primary" : "text-white"
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-6 text-sm font-bold uppercase tracking-widest mt-4 w-full max-w-xs">
            Book Now
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
