import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Wrench, Upload, Loader2 } from "lucide-react";

const SERVICE_TYPES = [
  "Electrician",
  "Plumber",
  "Carpenter",
  "Mechanic",
  "Painter",
  "AC Repair",
  "Cleaner"
];

const API_URL = import.meta.env.VITE_API_URL;

const JoinTechnician = () => {
  const navigate = useNavigate();
  const { signUpWithEmail } = useAuth();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    mobileNumber: "",
    email: "",
    password: "",
    serviceType: "",
    experienceYears: "",
    location: "",
    bio: "",
    hourlyRate: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Step 1: Create user account via our API
      await signUpWithEmail(formData.email, formData.password, formData.fullName);
      
      const token = localStorage.getItem('fixmate_token');

      // Step 2: Create technician profile
      const response = await fetch(`${API_URL}/technicians`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          businessName: formData.fullName,
          bio: formData.bio,
          services: [formData.serviceType],
          experienceYears: parseInt(formData.experienceYears),
          location: formData.location,
          hourlyRate: parseFloat(formData.hourlyRate),
          profilePicture: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=150&h=150&fit=crop' // Placeholder
        })
      });

      const result = await response.json();

      if (result.success) {
        toast.success("Registration successful! Welcome to the team.");
        navigate('/dashboard');
      } else {
        throw new Error(result.message);
      }
    } catch (error: any) {
      console.error('Registration error:', error);
      toast.error(error.message || "Failed to complete registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Wrench className="h-10 w-10 text-primary" />
              <h1 className="text-4xl font-bold">Join as Technician</h1>
            </div>
            <p className="text-muted-foreground">Start connecting with customers today</p>
          </div>

          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name</Label>
                  <Input value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label>Mobile Number</Label>
                  <Input type="tel" value={formData.mobileNumber} onChange={e => setFormData({...formData, mobileNumber: e.target.value})} required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Service Type</Label>
                  <Select onValueChange={v => setFormData({...formData, serviceType: v})} required>
                    <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                    <SelectContent>
                      {SERVICE_TYPES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Experience (Years)</Label>
                  <Input type="number" value={formData.experienceYears} onChange={e => setFormData({...formData, experienceYears: e.target.value})} required />
                </div>
                <div className="space-y-2">
                  <Label>Hourly Rate (₹)</Label>
                  <Input type="number" value={formData.hourlyRate} onChange={e => setFormData({...formData, hourlyRate: e.target.value})} required />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Location</Label>
                <Input value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required />
              </div>

              <div className="space-y-2">
                <Label>Short Bio</Label>
                <Textarea value={formData.bio} onChange={e => setFormData({...formData, bio: e.target.value})} required className="min-h-[100px]" />
              </div>

              <Button type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? <Loader2 className="mr-2 animate-spin" /> : "Complete Registration"}
              </Button>
            </form>
          </Card>
        </div>
      </main>
    </div>
  );
};

// Import Card component logic
const Card = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-card rounded-lg shadow-lg border border-border ${className}`}>{children}</div>
);

export default JoinTechnician;