import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, MapPin, Briefcase, CheckCircle, Heart, Clock, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Technician {
  _id: string;
  businessName: string;
  bio: string;
  profilePicture: string;
  services: string[];
  experienceYears: number;
  hourlyRate: number;
  location: string;
  isVerified: boolean;
  ratingAverage: number;
  totalJobs: number;
  completedJobs: number;
}

const API_URL = import.meta.env.VITE_API_URL;

const TechnicianCard = ({ tech }: { tech: Technician }) => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [favorited, setFavorited] = useState(false);
  const initials = (tech.businessName || "T")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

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
            <AvatarImage src={tech.profilePicture} alt={tech.businessName} />
            <AvatarFallback className="bg-primary/10 text-primary font-bold text-lg">{initials}</AvatarFallback>
          </Avatar>
          {tech.isVerified && (
            <CheckCircle className="absolute -bottom-1 -right-1 h-5 w-5 text-primary fill-background" />
          )}
        </div>
        <div className="flex-1 min-w-0 pr-8">
          <h3 className="font-bold text-lg group-hover:text-primary transition-colors truncate">
            {tech.businessName}
          </h3>
          <p className="text-sm text-muted-foreground">{tech.services.join(", ")}</p>
          {tech.isVerified && (
            <Badge variant="secondary" className="text-xs mt-1">
              <CheckCircle className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-2 mb-4 text-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="h-4 w-4 fill-primary text-primary" />
            <span className="font-semibold">{tech.ratingAverage.toFixed(1)}</span>
            <span className="text-muted-foreground">({tech.completedJobs} jobs)</span>
          </div>
          <span className="text-muted-foreground">{tech.experienceYears} yrs exp</span>
        </div>
        <div className="flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{tech.location}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-4 border-t">
        <div>
          <p className="text-xs text-muted-foreground">Starting at</p>
          <p className="text-2xl font-bold text-primary">₹{tech.hourlyRate}/hr</p>
        </div>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => navigate(`/technician/${tech._id}`)}
          >
            Profile
          </Button>
          <Button
            size="sm"
            onClick={() =>
              navigate("/book-service", {
                state: { technicianId: tech._id, serviceType: tech.services[0] },
              })
            }
          >
            Book
          </Button>
        </div>
      </div>
    </Card>
  );
};

const AvailableTechnicians = ({ selectedService, onClearFilter }: { selectedService?: string | null; onClearFilter?: () => void }) => {
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const fetchTechnicians = async () => {
      try {
        const response = await fetch(`${API_URL}/technicians`);
        const result = await response.json();
        
        if (result.success) {
          setTechnicians(result.data);
        } else {
          throw new Error(result.message);
        }
      } catch (error) {
        console.error("Error fetching technicians:", error);
        toast({
          title: "Error",
          description: "Failed to load technicians.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchTechnicians();
  }, []);

  const filteredTechnicians = useMemo(() => {
    if (!selectedService) return technicians;
    return technicians.filter((tech) => 
      tech.services.some(s => s.toLowerCase().includes(selectedService.toLowerCase()))
    );
  }, [technicians, selectedService]);

  return (
    <section id="available-technicians" className="py-20 bg-muted/30 scroll-mt-20">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Badge variant="secondary" className="mb-4">Top Rated Pros</Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Available Technicians</h2>
          <p className="text-muted-foreground">
            {selectedService
              ? `Showing technicians for ${selectedService}`
              : "Verified professionals ready to help you today"}
          </p>
          {selectedService && (
            <Button variant="outline" size="sm" className="mt-4" onClick={onClearFilter}>
              <X className="h-4 w-4 mr-1" /> Clear filter
            </Button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : filteredTechnicians.length === 0 ? (
          <Card className="p-10 text-center max-w-xl mx-auto">
            <p className="text-muted-foreground">No technicians available for this selection.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTechnicians.map((tech) => (
              <TechnicianCard key={tech._id} tech={tech} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default AvailableTechnicians;
