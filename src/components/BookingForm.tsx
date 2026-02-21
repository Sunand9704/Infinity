import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const BookingForm = () => {
  return (
    <div className="bg-card rounded-lg p-6 border border-border">
      <h3 className="font-serif text-lg font-semibold mb-4">Quick Booking</h3>
      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Your Name</label>
          <Input placeholder="John Doe" className="bg-secondary" />
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Phone Number</label>
          <Input placeholder="Phone" className="bg-secondary" />
        </div>
      </div>
      <div className="mb-3">
        <label className="text-xs text-muted-foreground mb-1 block">Service</label>
        <Select>
          <SelectTrigger className="bg-secondary">
            <SelectValue placeholder="Hair Styling" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="hair">Hair Styling</SelectItem>
            <SelectItem value="skin">Skin Care</SelectItem>
            <SelectItem value="spa">Spa & Wellness</SelectItem>
            <SelectItem value="bridal">Bridal & Special</SelectItem>
            <SelectItem value="kids">Kids Grooming</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="mb-4">
        <label className="text-xs text-muted-foreground mb-1 block">Date</label>
        <Input type="date" className="bg-secondary" />
      </div>
      <Button className="w-full rounded-full uppercase tracking-wider font-semibold">
        Confirm Appointment
      </Button>
    </div>
  );
};

export default BookingForm;
