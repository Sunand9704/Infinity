import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="text-center relative">
        <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full -z-10" />
        <h1 className="text-8xl md:text-9xl font-serif text-primary italic mb-6">404</h1>
        <h2 className="text-2xl md:text-3xl font-serif text-white uppercase tracking-widest mb-6">Page Not Found</h2>
        <p className="mb-10 text-white/40 max-w-md mx-auto leading-relaxed">
          The sanctuary you are looking for has moved or does not exist. Let us guide you back to elegance.
        </p>
        <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-10 py-7 text-xs font-bold uppercase tracking-widest" asChild>
          <Link to="/">Return to Infinity</Link>
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
