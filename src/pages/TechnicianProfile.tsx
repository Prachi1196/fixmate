import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { supabase } from "@/integrations/supabase/client";
import {
  Star,
  MapPin,
  Clock,
  CheckCircle,
  Shield,
  Award,
  Calendar,
  ThumbsUp,
  Briefcase,
} from "lucide-react";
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
  created_at: string;
}

interface Review {
  id: string;
  rating: number;
  review_text: string | null;
  response_from_technician: string | null;
  helpful_count: number;
  created_at: string;
  technician_id: string;
}

interface Portfolio {
  id: string;
  title: string;
  description: string | null;
  images: string[] | null;
  service_type: string;
  project_date: string | null;
}

const TechnicianProfile = () => {
  const { technicianId } = useParams<{ technicianId: string }>();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [technician, setTechnician] = useState<Technician | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [portfolio, setPortfolio] = useState<Portfolio[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (technicianId) {
      fetchTechnicianData();
    }
  }, [technicianId]);

  const fetchTechnicianData = async () => {
    try {
      // Fetch technician details from public view (excludes contact info)
      const { data: techData, error: techError } = await supabase
        .from("technicians_public" as any)
        .select("*")
        .eq("id", technicianId)
        .maybeSingle();

      if (techError) throw techError;
      if (techData) {
        setTechnician(techData as unknown as Technician);
      }

      // Fetch reviews from public view (excludes user_id and booking_id)
      const { data: reviewData, error: reviewError } = await supabase
        .from("reviews_public" as any)
        .select("*")
        .eq("technician_id", technicianId)
        .order("created_at", { ascending: false });

      if (reviewError) throw reviewError;
      setReviews((reviewData || []) as unknown as Review[]);

      // Fetch portfolio
      const { data: portfolioData, error: portfolioError } = await supabase
        .from("portfolio")
        .select("*")
        .eq("technician_id", technicianId)
        .order("project_date", { ascending: false });

      if (portfolioError) throw portfolioError;
      setPortfolio(portfolioData || []);
    } catch (error) {
      console.error("Error fetching technician data:", error);
      toast({
        title: "Error",
        description: "Failed to load technician profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getRatingDistribution = () => {
    const distribution = [0, 0, 0, 0, 0];
    reviews.forEach((review) => {
      distribution[review.rating - 1]++;
    });
    return distribution.reverse();
  };

  const handleBookNow = () => {
    navigate("/book-service", { state: { technicianId, serviceType: technician?.services[0] } });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
        </div>
      </div>
    );
  }

  if (!technician) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Technician not found</h1>
          <Button onClick={() => navigate(-1)}>Go Back</Button>
        </div>
      </div>
    );
  }

  const ratingDistribution = getRatingDistribution();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-12 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left: Profile Info */}
              <div className="flex-1">
                <div className="flex items-start gap-6">
                  <Avatar className="h-32 w-32">
                    <AvatarImage src={technician.profile_picture || undefined} />
                    <AvatarFallback className="text-3xl">
                      {(technician.business_name || "T").charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <h1 className="text-3xl font-bold mb-2">{technician.business_name || "Professional Technician"}</h1>
                    
                    <div className="flex items-center gap-3 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="h-5 w-5 fill-primary text-primary" />
                        <span className="text-xl font-bold">{technician.rating_average.toFixed(1)}</span>
                        <span className="text-muted-foreground">({technician.total_jobs} reviews)</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {technician.is_verified && (
                        <Badge className="gap-1">
                          <CheckCircle className="h-3 w-3" />
                          Verified
                        </Badge>
                      )}
                      {technician.background_check_status === "verified" && (
                        <Badge className="gap-1" variant="secondary">
                          <Shield className="h-3 w-3" />
                          Background Checked
                        </Badge>
                      )}
                      {technician.insurance_verified && (
                        <Badge className="gap-1" variant="secondary">
                          <Shield className="h-3 w-3" />
                          Insured
                        </Badge>
                      )}
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      {technician.service_area_cities && technician.service_area_cities.length > 0 && (
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{technician.service_area_cities.join(", ")}</span>
                        </div>
                      )}
                      {technician.experience_years && (
                        <div className="flex items-center gap-2">
                          <Briefcase className="h-4 w-4" />
                          <span>{technician.experience_years} years experience</span>
                        </div>
                      )}
                      {technician.response_time_avg && (
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span>Usually responds in {technician.response_time_avg} minutes</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>Member since {new Date(technician.created_at).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Booking Card */}
              <Card className="lg:w-80 p-6 h-fit lg:sticky lg:top-24">
                <div className="text-center mb-6">
                  <p className="text-3xl font-bold text-primary">₹{technician.hourly_rate}/hour</p>
                  <Badge variant="secondary" className="mt-2">Available today</Badge>
                </div>
                <Button onClick={handleBookNow} className="w-full mb-4" size="lg">
                  Book Now
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  {technician.completed_jobs} completed jobs
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-12">
          <div className="container px-4 md:px-6">
            <Tabs defaultValue="about" className="space-y-8">
              <TabsList className="grid w-full grid-cols-3 lg:w-auto lg:inline-grid">
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio ({portfolio.length})</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({reviews.length})</TabsTrigger>
              </TabsList>

              {/* About Tab */}
              <TabsContent value="about" className="space-y-8">
                <Card className="p-6">
                  <h2 className="text-2xl font-bold mb-4">About</h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {technician.bio || "Professional service provider with years of experience."}
                  </p>

                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Services Offered</h3>
                      <div className="flex flex-wrap gap-2">
                        {technician.services.map((service, idx) => (
                          <Badge key={idx} variant="outline">{service}</Badge>
                        ))}
                      </div>
                    </div>

                    {technician.certifications && technician.certifications.length > 0 && (
                      <div>
                        <h3 className="font-semibold mb-3 flex items-center gap-2">
                          <Award className="h-5 w-5 text-primary" />
                          Certifications
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {technician.certifications.map((cert, idx) => (
                            <Badge key={idx} variant="secondary" className="gap-1">
                              <CheckCircle className="h-3 w-3" />
                              {cert}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </TabsContent>

              {/* Portfolio Tab */}
              <TabsContent value="portfolio">
                {portfolio.length === 0 ? (
                  <Card className="p-12 text-center">
                    <p className="text-muted-foreground">No portfolio items yet.</p>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {portfolio.map((item) => (
                      <Card key={item.id} className="overflow-hidden group cursor-pointer hover:shadow-xl transition-all">
                        {item.images && item.images.length > 0 && (
                          <div className="aspect-video bg-muted overflow-hidden">
                            <img
                              src={item.images[0]}
                              alt={item.title}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                            />
                          </div>
                        )}
                        <div className="p-4">
                          <Badge variant="outline" className="mb-2">{item.service_type}</Badge>
                          <h3 className="font-semibold mb-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                          {item.project_date && (
                            <p className="text-xs text-muted-foreground mt-2">
                              {new Date(item.project_date).toLocaleDateString()}
                            </p>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews" className="space-y-6">
                {/* Rating Overview */}
                <Card className="p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="text-center">
                      <div className="text-5xl font-bold mb-2">{technician.rating_average.toFixed(1)}</div>
                      <div className="flex items-center justify-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.round(technician.rating_average)
                                ? "fill-primary text-primary"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-muted-foreground">{reviews.length} reviews</p>
                    </div>
                    <div className="space-y-2">
                      {[5, 4, 3, 2, 1].map((stars, idx) => (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-sm w-12">{stars} stars</span>
                          <Progress
                            value={reviews.length > 0 ? (ratingDistribution[idx] / reviews.length) * 100 : 0}
                            className="flex-1"
                          />
                          <span className="text-sm text-muted-foreground w-12 text-right">
                            {ratingDistribution[idx]}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>

                {/* Individual Reviews */}
                {reviews.length === 0 ? (
                  <Card className="p-12 text-center">
                    <p className="text-muted-foreground">No reviews yet.</p>
                  </Card>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <Card key={review.id} className="p-6">
                        <div className="flex items-start gap-4">
                          <Avatar>
                            <AvatarFallback>U</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`h-4 w-4 ${
                                      i < review.rating ? "fill-primary text-primary" : "text-muted-foreground"
                                    }`}
                                  />
                                ))}
                              </div>
                              <span className="text-sm text-muted-foreground">
                                {new Date(review.created_at).toLocaleDateString()}
                              </span>
                            </div>
                            {review.review_text && (
                              <p className="text-muted-foreground mb-3">{review.review_text}</p>
                            )}
                            {review.response_from_technician && (
                              <div className="bg-muted p-4 rounded-lg mt-3">
                                <p className="text-sm font-semibold mb-1">Technician Response:</p>
                                <p className="text-sm text-muted-foreground">{review.response_from_technician}</p>
                              </div>
                            )}
                            <Button variant="ghost" size="sm" className="mt-2">
                              <ThumbsUp className="h-4 w-4 mr-1" />
                              Helpful ({review.helpful_count})
                            </Button>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TechnicianProfile;
