import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { 
  Wrench, 
  Calendar as CalendarIcon, 
  MapPin, 
  Clock, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Loader2
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const API_URL = import.meta.env.VITE_API_URL;

const BookService = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [technicians, setTechnicians] = useState<any[]>([]);
  
  const [formData, setFormData] = useState({
    service: location.state?.serviceType || "",
    technicianId: location.state?.technicianId || "",
    description: "",
    date: "",
    timeSlot: "",
    address: "",
    city: "Nagpur",
    state: "Maharashtra",
    zip: "",
    fullName: user?.fullName || ""
  });

  useEffect(() => {
    fetchTechnicians();
  }, []);

  const fetchTechnicians = async () => {
    try {
      const response = await fetch(`${API_URL}/technicians`);
      const result = await response.json();
      if (result.success) setTechnicians(result.data);
    } catch (error) {
      console.error("Error fetching technicians:", error);
    }
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('fixmate_token');
      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          serviceType: formData.service,
          technician: formData.technicianId || null,
          description: formData.description,
          scheduledDate: formData.date,
          scheduledTime: formData.timeSlot,
          address: {
            street: formData.address,
            city: formData.city,
            state: formData.state,
            zip: formData.zip,
            name: formData.fullName
          },
          status: 'pending',
          estimatedPrice: 500 // Flat rate for demo
        })
      });

      const result = await response.json();

      if (result.success) {
        toast({ title: "Booking Successful!", description: "Your service request has been sent." });
        navigate("/dashboard");
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      toast({ title: "Booking Failed", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const selectedTech = technicians.find(t => t._id === formData.technicianId);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container max-w-4xl mx-auto py-20 px-4">
        <Card className="p-8">
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold mb-2">Book a Professional</h1>
            <p className="text-muted-foreground">Step {step} of 4: {step === 1 ? 'Details' : step === 2 ? 'Schedule' : step === 3 ? 'Location' : 'Confirm'}</p>
          </div>

          <div className="space-y-6">
            {step === 1 && (
              <div className="space-y-4 animate-fade-in">
                <label className="block text-sm font-medium">Service Type</label>
                <select 
                  className="w-full p-2 border border-input rounded-md bg-background text-foreground"
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                >
                  <option value="">Select a service</option>
                  <option value="Plumber">Plumbing (Plumber)</option>
                  <option value="Electrician">Electrical (Electrician)</option>
                  <option value="AC Repair">AC Repair</option>
                  <option value="Computer Repair">Computer Repair</option>
                  <option value="Mechanic">Mechanic / Vehicle Repair</option>
                </select>
                <label className="block text-sm font-medium">Description</label>
                <textarea 
                  className="w-full p-2 border border-input rounded-md h-32 bg-background text-foreground"
                  placeholder="Describe your issue..."
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
                <div className="space-y-4">
                  <label className="block text-sm font-medium">Date</label>
                  <input 
                    type="date" 
                    className="w-full p-2 border border-input rounded-md bg-background text-foreground"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                </div>
                <div className="space-y-4">
                  <label className="block text-sm font-medium">Time Slot</label>
                  <select 
                    className="w-full p-2 border border-input rounded-md bg-background text-foreground"
                    value={formData.timeSlot}
                    onChange={(e) => setFormData({...formData, timeSlot: e.target.value})}
                  >
                    <option value="">Select time</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="05:00 PM">05:00 PM</option>
                  </select>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4 animate-fade-in">
                <label className="block text-sm font-medium">Street Address</label>
                <input 
                  type="text" 
                  className="w-full p-2 border border-input rounded-md bg-background text-foreground"
                  placeholder="123 Main St"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium">City</label>
                    <input type="text" className="w-full p-2 border border-input rounded-md bg-background text-foreground" value={formData.city} readOnly />
                  </div>
                  <div>
                    <label className="block text-sm font-medium">ZIP Code</label>
                    <input 
                      type="text" 
                      className="w-full p-2 border border-input rounded-md bg-background text-foreground"
                      value={formData.zip}
                      onChange={(e) => setFormData({...formData, zip: e.target.value})}
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-muted/30 p-6 rounded-lg space-y-4">
                  <div className="flex justify-between border-b pb-4">
                    <span className="font-medium">Service</span>
                    <span>{formData.service}</span>
                  </div>
                  <div className="flex justify-between border-b pb-4">
                    <span className="font-medium">Schedule</span>
                    <span>{formData.date} at {formData.timeSlot}</span>
                  </div>
                  <div className="flex justify-between border-b pb-4">
                    <span className="font-medium">Address</span>
                    <span>{formData.address}, {formData.city}</span>
                  </div>
                  {selectedTech && (
                    <div className="flex justify-between items-center bg-primary/5 p-3 rounded">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="h-5 w-5 text-primary" />
                        <span className="font-semibold">{selectedTech.businessName}</span>
                      </div>
                      <span className="text-sm font-bold">₹{selectedTech.hourlyRate}/hr</span>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex justify-between pt-8">
              <Button 
                variant="outline" 
                onClick={() => setStep(s => s - 1)}
                disabled={step === 1 || loading}
              >
                <ChevronLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              
              {step < 4 ? (
                <Button onClick={() => setStep(s => s + 1)}>
                  Next <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button 
                  onClick={handleConfirmBooking} 
                  disabled={loading}
                  className="bg-primary hover:bg-primary/90"
                >
                  {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : 'Confirm Booking'}
                </Button>
              )}
            </div>
          </div>
        </Card>
      </main>
      <Footer />
    </div>
  );
};

export default BookService;