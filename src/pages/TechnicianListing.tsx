import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { supabase } from "@/integrations/supabase/client";
import { Star, MapPin, Clock, CheckCircle, Shield, SlidersHorizontal, Grid3x3, List } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Technician {
  id: string;
  business_name: string | null;
  bio: string | null;
  profile_picture: string | null;
  services: string[];
  experience_years: number | null;
  certifications: string[] | null;
  hourly_rate: number;
  service_area_cities: string[] | null;
  response_time_avg: number | null;
  is_verified: boolean;
  background_check_status: string;
  insurance_verified: boolean;
  rating_average: number;
  total_jobs: number;
  completed_jobs: number;
  user_id: string;
}

const TechnicianListing = () => {
  const { serviceType } = useParams<{ serviceType: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [filteredTechnicians, setFilteredTechnicians] = useState<Technician[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("recommended");
  const [priceRange, setPriceRange] = useState([50, 200]);
  const [ratingFilter, setRatingFilter] = useState<number>(0);
  const [experienceFilter, setExperienceFilter] = useState<string>("all");

  useEffect(() => {
    fetchTechnicians();
  }, [serviceType]);

  useEffect(() => {
    applyFilters();
  }, [technicians, sortBy, priceRange, ratingFilter, experienceFilter]);

  const fetchTechnicians = async () => {
    try {
      // Use public view that excludes sensitive contact info
      let query = supabase
        .from("technicians_public" as any)
        .select("*");

      if (serviceType) {
        const formattedService = serviceType.charAt(0).toUpperCase() + serviceType.slice(1);
        query = query.contains("services", [formattedService]);
      }

      const { data, error } = await query;

      if (error) throw error;
      setTechnicians((data || []) as unknown as Technician[]);
    } catch (error) {
      console.error("Error fetching technicians:", error);
      toast({
        title: "Error",
        description: "Failed to load technicians. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...technicians];

    // Price filter
    filtered = filtered.filter(
      (tech) => tech.hourly_rate >= priceRange[0] && tech.hourly_rate <= priceRange[1]
    );

    // Rating filter
    if (ratingFilter > 0) {
      filtered = filtered.filter((tech) => tech.rating_average >= ratingFilter);
    }

    // Experience filter
    if (experienceFilter !== "all") {
      const [min, max] = experienceFilter.split("-").map(Number);
      filtered = filtered.filter((tech) => {
        const exp = tech.experience_years || 0;
        return max ? exp >= min && exp <= max : exp >= min;
      });
    }

    // Sorting
    switch (sortBy) {
      case "highest-rated":
        filtered.sort((a, b) => b.rating_average - a.rating_average);
        break;
      case "lowest-price":
        filtered.sort((a, b) => a.hourly_rate - b.hourly_rate);
        break;
      case "most-reviews":
        filtered.sort((a, b) => b.total_jobs - a.total_jobs);
        break;
      default: // recommended
        filtered.sort((a, b) => {
          const scoreA = a.rating_average * 0.5 + (a.completed_jobs / 100) * 0.3 + (a.is_verified ? 20 : 0);
          const scoreB = b.rating_average * 0.5 + (b.completed_jobs / 100) * 0.3 + (b.is_verified ? 20 : 0);
          return scoreB - scoreA;
        });
    }

    setFilteredTechnicians(filtered);
  };

  const clearFilters = () => {
    setPriceRange([50, 200]);
    setRatingFilter(0);
    setExperienceFilter("all");
  };

  const FilterSidebar = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-3">Price Range</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={50}
          max={200}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹{priceRange[0]}/hr</span>
          <span>₹{priceRange[1]}/hr</span>
        </div>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Rating</h3>
        <Select value={ratingFilter.toString()} onValueChange={(v) => setRatingFilter(Number(v))}>
          <SelectTrigger>
            <SelectValue placeholder="All ratings" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="0">All ratings</SelectItem>
            <SelectItem value="5">5 stars</SelectItem>
            <SelectItem value="4">4+ stars</SelectItem>
            <SelectItem value="3">3+ stars</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="font-semibold mb-3">Experience</h3>
        <Select value={experienceFilter} onValueChange={setExperienceFilter}>
          <SelectTrigger>
            <SelectValue placeholder="All experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All experience</SelectItem>
            <SelectItem value="0-2">0-2 years</SelectItem>
            <SelectItem value="3-5">3-5 years</SelectItem>
            <SelectItem value="5-10">5-10 years</SelectItem>
            <SelectItem value="10-100">10+ years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" onClick={clearFilters} className="w-full">
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        {/* Header */}
        <section className="py-12 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="max-w-4xl">
              <p className="text-sm text-muted-foreground mb-2">
                Home &gt; Services &gt; {serviceType ? serviceType.charAt(0).toUpperCase() + serviceType.slice(1) : "All"} &gt; Find Technicians
              </p>
              <h1 className="text-4xl font-bold mb-2">
                {serviceType ? `${serviceType.charAt(0).toUpperCase() + serviceType.slice(1)} Technicians` : "All Technicians"} Near You
              </h1>
              <p className="text-lg text-muted-foreground">
                Browse {filteredTechnicians.length} verified professionals available in your area
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-8">
          <div className="container px-4 md:px-6">
            <div className="flex gap-8">
              {/* Desktop Filter Sidebar */}
              <aside className="hidden lg:block w-64 flex-shrink-0">
                <div className="sticky top-24">
                  <Card className="p-6">
                    <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                      <SlidersHorizontal className="h-5 w-5" />
                      Filters
                    </h2>
                    <FilterSidebar />
                  </Card>
                </div>
              </aside>

              {/* Main Content Area */}
              <div className="flex-1">
                {/* Controls */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    {/* Mobile Filter Button */}
                    <Sheet>
                      <SheetTrigger asChild>
                        <Button variant="outline" className="lg:hidden">
                          <SlidersHorizontal className="h-4 w-4 mr-2" />
                          Filters
                        </Button>
                      </SheetTrigger>
                      <SheetContent side="left">
                        <SheetHeader>
                          <SheetTitle>Filters</SheetTitle>
                        </SheetHeader>
                        <div className="mt-6">
                          <FilterSidebar />
                        </div>
                      </SheetContent>
                    </Sheet>

                    {/* Sort Dropdown */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-48">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="recommended">Recommended</SelectItem>
                        <SelectItem value="highest-rated">Highest Rated</SelectItem>
                        <SelectItem value="most-reviews">Most Reviews</SelectItem>
                        <SelectItem value="lowest-price">Lowest Price</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* View Toggle */}
                  <div className="flex gap-2">
                    <Button
                      variant={viewMode === "grid" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("grid")}
                    >
                      <Grid3x3 className="h-4 w-4" />
                    </Button>
                    <Button
                      variant={viewMode === "list" ? "default" : "outline"}
                      size="icon"
                      onClick={() => setViewMode("list")}
                    >
                      <List className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Technician Cards */}
                {loading ? (
                  <div className="flex items-center justify-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                  </div>
                ) : filteredTechnicians.length === 0 ? (
                  <Card className="p-12 text-center">
                    <p className="text-lg text-muted-foreground">No technicians found matching your criteria.</p>
                    <Button onClick={clearFilters} className="mt-4">Clear Filters</Button>
                  </Card>
                ) : (
                  <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" : "space-y-4"}>
                    {filteredTechnicians.map((tech) => (
                      <Card
                        key={tech.id}
                        className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
                        onClick={() => navigate(`/technician/${tech.id}`)}
                      >
                        <div className="flex items-start gap-4">
                          <div className="relative">
                            <div className="w-16 h-16 rounded-full bg-muted overflow-hidden">
                              {tech.profile_picture ? (
                                <img src={tech.profile_picture} alt={tech.business_name || "Technician"} className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center bg-primary/10 text-primary text-2xl font-bold">
                                  {(tech.business_name || "T").charAt(0).toUpperCase()}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                                  {tech.business_name || "Professional Technician"}
                                </h3>
                                {tech.experience_years && (
                                  <p className="text-sm text-muted-foreground">{tech.experience_years} years experience</p>
                                )}
                              </div>
                              <div className="flex gap-1">
                                {tech.is_verified && (
                                  <Badge variant="secondary" className="text-xs">
                                    <CheckCircle className="h-3 w-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-1 mb-2">
                              <Star className="h-4 w-4 fill-primary text-primary" />
                              <span className="font-semibold">{tech.rating_average.toFixed(1)}</span>
                              <span className="text-muted-foreground text-sm">({tech.total_jobs} reviews)</span>
                            </div>

                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {tech.bio || "Professional service provider"}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-3">
                              {tech.services.slice(0, 3).map((service, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {service}
                                </Badge>
                              ))}
                            </div>

                            <div className="flex items-center justify-between pt-3 border-t">
                              <div>
                                <p className="text-2xl font-bold text-primary">₹{tech.hourly_rate}/hr</p>
                                {tech.response_time_avg && (
                                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    Responds in {tech.response_time_avg} min
                                  </p>
                                )}
                              </div>
                              <Button size="sm">View Profile</Button>
                            </div>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TechnicianListing;
