import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Briefcase, CheckCircle, Phone, Heart, Clock, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Technician = {
  id: string;
  name: string;
  service: string;
  experience: number;
  rating: number;
  jobsCompleted: number;
  availability: string;
  location: string;
  charge: number;
  avatar?: string;
};

const TECHNICIANS: Technician[] = [
  { id: "p1", name: "Ramesh Patil", service: "Plumbing", experience: 5, rating: 4.7, jobsCompleted: 214, availability: "Available Today", location: "Pune", charge: 699 },
  { id: "p2", name: "Suresh Jadhav", service: "Plumbing", experience: 3, rating: 4.5, jobsCompleted: 148, availability: "Available Tomorrow", location: "Pimpri", charge: 749 },
  { id: "e1", name: "Amit Shinde", service: "Electrical", experience: 6, rating: 4.8, jobsCompleted: 302, availability: "Available Today", location: "Wakad", charge: 599 },
  { id: "e2", name: "Vikram More", service: "Electrical", experience: 4, rating: 4.6, jobsCompleted: 189, availability: "Busy Until Evening", location: "Hinjewadi", charge: 649 },
  { id: "h1", name: "Nitin Kale", service: "HVAC", experience: 7, rating: 4.9, jobsCompleted: 351, availability: "Available Today", location: "Baner", charge: 899 },
  { id: "h2", name: "Rahul Deshmukh", service: "HVAC", experience: 5, rating: 4.7, jobsCompleted: 240, availability: "Available Tomorrow", location: "Aundh", charge: 949 },
  { id: "a1", name: "Karan Pawar", service: "Appliance Repair", experience: 4, rating: 4.6, jobsCompleted: 178, availability: "Available Today", location: "Kothrud", charge: 799 },
  { id: "a2", name: "Deepak Salunke", service: "Appliance Repair", experience: 6, rating: 4.8, jobsCompleted: 290, availability: "Available in 2 Hours", location: "Hadapsar", charge: 849 },
  { id: "c1", name: "Mahesh Lokhande", service: "Carpentry", experience: 8, rating: 4.9, jobsCompleted: 402, availability: "Available Tomorrow", location: "Nigdi", charge: 999 },
  { id: "c2", name: "Pravin Gaikwad", service: "Carpentry", experience: 5, rating: 4.5, jobsCompleted: 196, availability: "Available Today", location: "Chinchwad", charge: 1049 },
  { id: "pa1", name: "Sanjay Bhosale", service: "Painting", experience: 9, rating: 4.9, jobsCompleted: 450, availability: "Available This Weekend", location: "Pashan", charge: 1299 },
  { id: "pa2", name: "Ajay Chavan", service: "Painting", experience: 6, rating: 4.7, jobsCompleted: 265, availability: "Available Tomorrow", location: "Shivajinagar", charge: 1349 },
];

const ALL_SERVICES = ["Plumbing", "Electrical", "HVAC", "Appliance Repair", "Carpentry", "Painting"];

// Map service card titles to internal technician service categories
const SERVICE_MAP: Record<string, string[]> = {
  "Plumbing": ["Plumbing"],
  "Electrical": ["Electrical"],
  "AC Service": ["HVAC"],
  "Appliance Fix": ["Appliance Repair"],
  "Home Renovation": ["Carpentry", "Painting"],
  "Computer Repair": [],
  "Vehicle Repair": [],
  "Mobile Repair": [],
};

const isAvailableNow = (status: string) => status.toLowerCase().includes("today") || status.toLowerCase().includes("hours");

const TechnicianCard = ({ tech }: { tech: Technician }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [favorited, setFavorited] = useState(false);
  const initials = tech.name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <Card className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group relative">
      <button
        onClick={() => {
          setFavorited(!favorited);
          toast({ title: favorited ? "Removed from favorites" : "Added to favorites" });
        }}
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
        aria-label="Save technician"
      >
        <Heart className={`h-4 w-4 ${favorited ? "fill-primary text-primary" : "text-muted-foreground"}`} />
      </button>

      <div className="flex items-start gap-4 mb-4">
        <div className="relative">
          <Avatar className="h-16 w-16">
            <AvatarImage src={tech.avatar} alt={tech.name} />
            <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">{initials}</AvatarFallback>
          </Avatar>
          <CheckCircle className="absolute -bottom-1 -right-1 h-5 w-5 text-primary fill-background" />
        </div>
        <div className="flex-1 min-w-0 pr-8">
          <h3 className="font-bold text-lg group-hover:text-primary transition-colors truncate">{tech.name}</h3>
          <p className="text-sm text-muted-foreground">{tech.service}</p>
          <Badge variant="secondary" className="text-xs mt-1">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        </div>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold">{tech.rating}</span>
            <span className="text-muted-foreground">({tech.jobsCompleted} jobs)</span>
          </div>
          <span className="text-muted-foreground">{tech.experience} yrs exp</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{tech.location}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <Badge variant={isAvailableNow(tech.availability) ? "default" : "outline"} className="text-xs">
            {tech.availability}
          </Badge>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <p className="text-xs text-muted-foreground">Starting at</p>
          <p className="text-2xl font-bold text-primary">₹{tech.charge}</p>
        </div>
        <div className="flex gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={() => toast({ title: "Connecting you to technician..." })}
            aria-label="Contact"
          >
            <Phone className="h-4 w-4" />
          </Button>
          <Button size="sm" onClick={() => navigate("/book-service")}>
            Book Now
          </Button>
        </div>
      </div>
    </Card>
  );
};

interface AvailableTechniciansProps {
  selectedService?: string | null;
  onClearFilter?: () => void;
}

const AvailableTechnicians = ({ selectedService, onClearFilter }: AvailableTechniciansProps) => {
  const visibleServices = useMemo(() => {
    if (!selectedService) return ALL_SERVICES;
    const mapped = SERVICE_MAP[selectedService];
    if (!mapped) return [];
    return mapped.filter((s) => ALL_SERVICES.includes(s));
  }, [selectedService]);

  const hasResults = visibleServices.some((s) => TECHNICIANS.some((t) => t.service === s));

  return (
    <section id="available-technicians" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge variant="secondary" className="mb-4">Top Rated Pros</Badge>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">Available Technicians</h2>
          <p className="text-lg text-muted-foreground">
            {selectedService
              ? `Showing technicians for ${selectedService}`
              : "Verified professionals ready to help you today across every service category"}
          </p>
          {selectedService && (
            <Button variant="outline" size="sm" className="mt-4" onClick={onClearFilter}>
              <X className="h-4 w-4 mr-1" />
              Clear filter
            </Button>
          )}
        </div>

        {!hasResults ? (
          <Card className="p-10 text-center max-w-xl mx-auto">
            <p className="text-lg text-muted-foreground">
              No technicians available for this service
            </p>
            {onClearFilter && (
              <Button variant="outline" className="mt-4" onClick={onClearFilter}>
                View all technicians
              </Button>
            )}
          </Card>
        ) : (
          <div className="space-y-12">
            {visibleServices.map((service) => {
              const techs = TECHNICIANS.filter((t) => t.service === service);
              if (techs.length === 0) return null;
              return (
                <div key={service}>
                  <div className="flex items-center gap-3 mb-6">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <h3 className="text-2xl font-bold">{service}</h3>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {techs.map((tech) => (
                      <TechnicianCard key={tech.id} tech={tech} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default AvailableTechnicians;
