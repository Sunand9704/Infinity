import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BookingForm = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Name</label>
          <Input
            placeholder="Enter name"
            className="bg-white/5 border-white/10 border-0 border-b rounded-none px-1 h-12 focus:border-primary transition-all placeholder:text-white/10 text-white"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Phone</label>
          <Input
            placeholder="Enter phone"
            className="bg-white/5 border-white/10 border-0 border-b rounded-none px-1 h-12 focus:border-primary transition-all placeholder:text-white/10 text-white"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Service Category</label>
        <Select>
          <SelectTrigger className="bg-white/5 border-white/10 border-0 border-b rounded-none px-1 h-12 focus:border-primary transition-all text-white/60">
            <SelectValue placeholder="Hair Styling" />
          </SelectTrigger>
          <SelectContent className="bg-[#1a1a1a] border-white/10 text-white">
            <SelectItem value="hair">Hair Styling</SelectItem>
            <SelectItem value="skin">Skin Care</SelectItem>
            <SelectItem value="spa">Spa & Wellness</SelectItem>
            <SelectItem value="bridal">Bridal & Special</SelectItem>
            <SelectItem value="kids">Kids Grooming</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-widest text-white/40 font-bold ml-1">Preferred Date</label>
        <Input
          type="date"
          className="bg-white/5 border-white/10 border-0 border-b rounded-none px-1 h-12 focus:border-primary transition-all text-white invert opacity-60"
        />
      </div>

      <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-8 font-bold uppercase tracking-[0.2em] text-xs shadow-2xl shadow-primary/20 transition-all duration-300 transform hover:-translate-y-1">
        CONFIRM BOOKING
      </Button>

      <p className="text-[9px] text-center text-white/20 uppercase tracking-[0.3em]">By booking you agree to our terms of service</p>
    </div>
  );
};

export default BookingForm;
