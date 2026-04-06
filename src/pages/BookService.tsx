import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { 
  Wrench, Zap, Wind, Package, Hammer, Paintbrush,
  Calendar, Clock, MapPin, Phone, Mail, User,
  CreditCard, Check, CheckCircle, ChevronLeft, ChevronRight,
  Shield, BadgeCheck, Clock3, Star, Navigation
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { z } from "zod";

// Validation schema for booking data
const bookingSchema = z.object({
  service: z.string().min(1, "Service is required"),
  description: z.string().max(1000).optional(),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[+]?[0-9]{10,15}$/, "Invalid phone number"),
  address: z.string().min(5, "Address must be at least 5 characters").max(200),
  city: z.string().min(2, "City is required"),
  state: z.string().min(2, "State is required"),
  zip: z.string().regex(/^[0-9]{5,6}$/, "Invalid ZIP code"),
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Invalid date format"),
  timeSlot: z.string().min(1, "Time slot is required"),
});
const services = [
  { id: "plumbing", name: "Plumbing", icon: Wrench, price: "From ₹699", description: "Pipe fixes, leak repairs, installations" },
  { id: "electrical", name: "Electrical", icon: Zap, price: "From ₹599", description: "Wiring, switches, appliance setup" },
  { id: "hvac", name: "HVAC", icon: Wind, price: "From ₹899", description: "AC repair, maintenance, installation" },
  { id: "appliance", name: "Appliance Repair", icon: Package, price: "From ₹799", description: "Washing machine, refrigerator, etc." },
  { id: "carpentry", name: "Carpentry", icon: Hammer, price: "From ₹999", description: "Furniture repair, installations" },
  { id: "painting", name: "Painting", icon: Paintbrush, price: "From ₹1,299", description: "Wall painting, touch-ups" },
];

const timeSlots = [
  { time: "8-10 AM", available: 3 },
  { time: "10-12 PM", available: 5 },
  { time: "12-2 PM", available: 2 },
  { time: "2-4 PM", available: 4 },
  { time: "4-6 PM", available: 6 },
  { time: "6-8 PM", available: 3 },
];

interface Technician {
  id: string;
  business_name: string | null;
  bio: string | null;
  profile_picture: string | null;
  services: string[];
  experience_years: number | null;
  hourly_rate: number;
  response_time_avg: number | null;
  is_verified: boolean;
  rating_average: number;
  total_jobs: number;
  completed_jobs: number;
}

const BookService = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const [step, setStep] = useState(1);
  const [technicians, setTechnicians] = useState<Technician[]>([]);
  const [loadingTechnicians, setLoadingTechnicians] = useState(false);
  const [formData, setFormData] = useState({
    service: "",
    selectedTechnicianId: "", // For UI display only, not saved to booking
    description: "",
    date: "",
    timeSlot: "",
    isExpress: false,
    address: "",
    city: "Nagpur",
    state: "Maharashtra",
    zip: "",
    name: "",
    phone: "",
    email: "",
    createAccount: false,
    paymentMethod: "Pay After Service",
    termsAgreed: false,
  });
  const [isLoading, setIsLoading] = useState(false);
  const [bookingId, setBookingId] = useState("");
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const handleCancelBooking = async () => {
    if (!bookingId) return;
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "cancelled" })
        .eq("id", bookingId);
      if (error) throw error;
      toast({ title: "Booking Cancelled", description: "Your booking has been cancelled successfully." });
      navigate("/");
    } catch {
      toast({ title: "Error", description: "Failed to cancel booking. Please try again.", variant: "destructive" });
    }
    setShowCancelDialog(false);
  };

  const handleReschedule = () => {
    setStep(3);
  };

  const handleCallTechnician = () => {
    toast({ title: "Connecting...", description: "Connecting you to your technician..." });
  };

  const progress = (step / 6) * 100;

  useEffect(() => {
    // Check if technician and service were pre-selected from profile page
    if (location.state?.technicianId) {
      updateFormData("selectedTechnicianId", location.state.technicianId);
      if (location.state.serviceType) {
        const serviceId = location.state.serviceType.toLowerCase().replace(' ', '');
        updateFormData("service", serviceId);
      }
      setStep(3); // Skip to date/time selection
    }
  }, [location.state]);

  useEffect(() => {
    if (formData.service && step === 2) {
      fetchTechnicians();
    }
  }, [formData.service, step]);

  const fetchTechnicians = async () => {
    setLoadingTechnicians(true);
    try {
      const selectedService = services.find(s => s.id === formData.service);
      if (!selectedService) return;

      // Use the public view that excludes sensitive contact info
      const { data, error } = await supabase
        .from("technicians_public" as any)
        .select("*")
        .contains("services", [selectedService.name]);

      if (error) throw error;

      // Sort by recommended - cast through unknown since view isn't in generated types
      const techData = (data || []) as unknown as Technician[];
      const sorted = techData.sort((a, b) => {
        const scoreA = a.rating_average * 0.5 + (a.completed_jobs / 100) * 0.3 + (a.is_verified ? 20 : 0);
        const scoreB = b.rating_average * 0.5 + (b.completed_jobs / 100) * 0.3 + (b.is_verified ? 20 : 0);
        return scoreB - scoreA;
      });

      setTechnicians(sorted);
    } catch (error) {
      console.error("Error fetching technicians:", error);
      toast({
        title: "Error",
        description: "Failed to load technicians. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoadingTechnicians(false);
    }
  };

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (step < 6) setStep(step + 1);
  };

  const prevStep = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleConfirmBooking = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please sign in to complete your booking.",
        variant: "destructive",
      });
      navigate("/auth");
      return;
    }

    setIsLoading(true);

    try {
      // Validate form data
      const validationResult = bookingSchema.safeParse({
        service: formData.service,
        description: formData.description,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        zip: formData.zip,
        name: formData.name,
        date: formData.isExpress ? new Date().toISOString().split('T')[0] : formData.date,
        timeSlot: formData.isExpress ? "Express" : formData.timeSlot,
      });

      if (!validationResult.success) {
        const firstError = validationResult.error.errors[0];
        toast({
          title: "Validation Error",
          description: firstError.message,
          variant: "destructive",
        });
        setIsLoading(false);
        return;
      }

      const serviceName = services.find(s => s.id === formData.service)?.name || formData.service;

      // Insert booking WITHOUT technician_id (security fix - technician must accept)
      const { data, error } = await supabase
        .from("bookings")
        .insert({
          user_id: user.id,
          technician_id: null, // Technician is NOT assigned on creation for security
          service_type: serviceName,
          description: formData.description || null,
          scheduled_date: formData.isExpress ? new Date().toISOString().split('T')[0] : formData.date,
          scheduled_time: formData.isExpress ? "Express (Within 2 hours)" : formData.timeSlot,
          address: {
            street: formData.address,
            city: formData.city,
            state: formData.state,
            zip: formData.zip,
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
          },
          status: "pending",
          payment_status: "unpaid",
          notes: formData.isExpress ? "Express service requested" : null,
        })
        .select()
        .single();

      if (error) throw error;

      setBookingId(data.id.substring(0, 8).toUpperCase());
      toast({
        title: "Booking Confirmed!",
        description: "Your service request has been submitted successfully.",
      });
      setStep(6);
    } catch (error: any) {
      console.error("Booking error:", error);
      toast({
        title: "Booking Failed",
        description: error.message || "Failed to create booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const selectedTechnician = technicians.find(t => t.id === formData.selectedTechnicianId);

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split('T')[0],
        day: date.getDate(),
        month: date.toLocaleDateString('en-US', { month: 'short' }),
        weekday: date.toLocaleDateString('en-US', { weekday: 'short' }),
      });
    }
    return dates;
  };

  const dates = generateDates();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-16 px-4 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Book a Service</h1>
          <Progress value={progress} className="h-2" />
          <p className="text-muted-foreground mt-2">Step {step} of 6</p>
        </div>

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Select Your Service</CardTitle>
                <CardDescription>Choose the type of service you need</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  {services.map((service) => {
                    const Icon = service.icon;
                    return (
                      <button
                        key={service.id}
                        onClick={() => updateFormData("service", service.id)}
                        className={cn(
                          "p-4 rounded-lg border-2 transition-all text-left hover:shadow-lg",
                          formData.service === service.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-primary/20">
                            <Icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground mb-1">{service.name}</h3>
                            <p className="text-sm text-muted-foreground mb-2">{service.description}</p>
                            <p className="text-sm font-semibold text-primary">{service.price}</p>
                          </div>
                          {formData.service === service.id && (
                            <CheckCircle className="h-5 w-5 text-primary" />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Describe Your Issue</Label>
                  <Textarea
                    id="description"
                    placeholder="Tell us more about what needs to be fixed..."
                    value={formData.description}
                    onChange={(e) => updateFormData("description", e.target.value)}
                    rows={4}
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-2">
              <Button
                onClick={() => navigate(`/services/${formData.service}/technicians`)}
                variant="outline"
                size="lg"
              >
                Browse All Technicians
              </Button>
              <Button
                onClick={nextStep}
                disabled={!formData.service}
                size="lg"
                className="gap-2"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Technician Selection */}
        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Select Your Technician</CardTitle>
                <CardDescription>
                  Choose from {technicians.length} verified {services.find(s => s.id === formData.service)?.name} professionals
                </CardDescription>
              </CardHeader>
              <CardContent>
                {loadingTechnicians ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                  </div>
                ) : technicians.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-4">No technicians available for this service.</p>
                    <Button onClick={() => setStep(1)} variant="outline">
                      Choose Different Service
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {technicians.slice(0, 5).map((tech) => (
                      <button
                        key={tech.id}
                        onClick={() => updateFormData("selectedTechnicianId", tech.id)}
                        className={cn(
                          "w-full p-4 rounded-lg border-2 transition-all text-left hover:shadow-lg",
                          formData.selectedTechnicianId === tech.id
                            ? "border-primary bg-primary/10"
                            : "border-border hover:border-primary/50"
                        )}
                      >
                        <div className="flex items-start gap-4">
                          <Avatar className="h-16 w-16">
                            <AvatarImage src={tech.profile_picture || undefined} />
                            <AvatarFallback className="text-xl">
                              {(tech.business_name || "T").charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>

                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h3 className="font-bold text-lg">{tech.business_name || "Professional Technician"}</h3>
                                {tech.experience_years && (
                                  <p className="text-sm text-muted-foreground">{tech.experience_years} years experience</p>
                                )}
                              </div>
                              {tech.is_verified && (
                                <Badge variant="secondary" className="text-xs">
                                  <CheckCircle className="h-3 w-3 mr-1" />
                                  Verified
                                </Badge>
                              )}
                            </div>

                            <div className="flex items-center gap-2 mb-2">
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 fill-primary text-primary" />
                                <span className="font-semibold">{tech.rating_average.toFixed(1)}</span>
                              </div>
                              <span className="text-muted-foreground text-sm">({tech.total_jobs} reviews)</span>
                              <span className="text-muted-foreground">•</span>
                              <span className="text-sm">{tech.completed_jobs} completed jobs</span>
                            </div>

                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {tech.bio || "Professional service provider"}
                            </p>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-4">
                                <div className="text-2xl font-bold text-primary">₹{tech.hourly_rate}/hr</div>
                                {tech.response_time_avg && (
                                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                    <Clock className="h-4 w-4" />
                                    {tech.response_time_avg} min response
                                  </div>
                                )}
                              </div>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  navigate(`/technician/${tech.id}`);
                                }}
                              >
                                View Profile
                              </Button>
                            </div>
                          </div>

                          {formData.selectedTechnicianId === tech.id && (
                            <CheckCircle className="h-6 w-6 text-primary flex-shrink-0" />
                          )}
                        </div>
                      </button>
                    ))}

                    {technicians.length > 5 && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => navigate(`/services/${formData.service}/technicians`)}
                      >
                        View All {technicians.length} Technicians
                      </Button>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button onClick={prevStep} variant="outline" size="lg" className="gap-2">
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                onClick={nextStep}
                disabled={!formData.selectedTechnicianId}
                size="lg"
                className="gap-2"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Date & Time Selection */}
        {step === 3 && (
          <div className="space-y-6 animate-fade-in">
            {selectedTechnician && (
              <Card className="bg-muted/30">
                <CardContent className="pt-6">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={selectedTechnician.profile_picture || undefined} />
                      <AvatarFallback>
                        {(selectedTechnician.business_name || "T").charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm text-muted-foreground">Booking with</p>
                      <p className="font-bold">{selectedTechnician.business_name || "Professional Technician"}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setStep(2)}
                    >
                      Change
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
            
            <Card>
              <CardHeader>
                <CardTitle>Choose Date & Time</CardTitle>
                <CardDescription>Select when you need the service</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Express Service Option */}
                <button
                  onClick={() => {
                    updateFormData("isExpress", !formData.isExpress);
                    updateFormData("timeSlot", "");
                    updateFormData("date", "");
                  }}
                  className={cn(
                    "w-full p-4 rounded-lg border-2 transition-all text-left",
                    formData.isExpress
                      ? "border-accent bg-accent/10"
                      : "border-border hover:border-accent/50"
                  )}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock3 className="h-6 w-6 text-accent" />
                      <div>
                        <h3 className="font-semibold text-foreground">Express Service</h3>
                        <p className="text-sm text-muted-foreground">Technician within 2 hours</p>
                      </div>
                    </div>
                    <span className="text-accent font-semibold">+₹299</span>
                  </div>
                </button>

                {!formData.isExpress && (
                  <>
                    {/* Date Selection */}
                    <div className="space-y-3">
                      <Label>Select Date</Label>
                      <div className="grid grid-cols-7 gap-2">
                        {dates.map((d) => (
                          <button
                            key={d.date}
                            onClick={() => updateFormData("date", d.date)}
                            className={cn(
                              "p-3 rounded-lg border transition-all text-center",
                              formData.date === d.date
                                ? "border-primary bg-primary/10"
                                : "border-border hover:border-primary/50"
                            )}
                          >
                            <div className="text-xs text-muted-foreground">{d.weekday}</div>
                            <div className="text-lg font-semibold">{d.day}</div>
                            <div className="text-xs text-muted-foreground">{d.month}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slot Selection */}
                    {formData.date && (
                      <div className="space-y-3">
                        <Label>Select Time Slot</Label>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot.time}
                              onClick={() => updateFormData("timeSlot", slot.time)}
                              className={cn(
                                "p-4 rounded-lg border transition-all",
                                formData.timeSlot === slot.time
                                  ? "border-primary bg-primary/10"
                                  : "border-border hover:border-primary/50"
                              )}
                            >
                              <div className="flex items-center justify-between mb-1">
                                <Clock className="h-4 w-4 text-primary" />
                                <CheckCircle
                                  className={cn(
                                    "h-4 w-4",
                                    formData.timeSlot === slot.time ? "text-primary" : "text-transparent"
                                  )}
                                />
                              </div>
                              <div className="font-semibold text-foreground">{slot.time}</div>
                              <div className="text-xs text-muted-foreground mt-1">
                                {slot.available} technicians available
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button onClick={prevStep} variant="outline" size="lg" className="gap-2">
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                onClick={nextStep}
                disabled={!formData.isExpress && (!formData.date || !formData.timeSlot)}
                size="lg"
                className="gap-2"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Location & Contact */}
        {step === 4 && (
          <div className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Location & Contact Details</CardTitle>
                <CardDescription>Service area: Nagpur, Maharashtra</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="address">Street Address</Label>
                  <Input
                    id="address"
                    placeholder="Enter your street address"
                    value={formData.address}
                    onChange={(e) => updateFormData("address", e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input
                      id="city"
                      value={formData.city}
                      onChange={(e) => updateFormData("city", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State</Label>
                    <Input
                      id="state"
                      value={formData.state}
                      onChange={(e) => updateFormData("state", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="zip">ZIP Code</Label>
                    <Input
                      id="zip"
                      placeholder="440001"
                      value={formData.zip}
                      onChange={(e) => updateFormData("zip", e.target.value)}
                    />
                  </div>
                </div>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold mb-4">Contact Information</h3>
                  
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) => updateFormData("name", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => updateFormData("phone", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="createAccount"
                        checked={formData.createAccount}
                        onChange={(e) => updateFormData("createAccount", e.target.checked)}
                        className="rounded border-border"
                      />
                      <Label htmlFor="createAccount" className="cursor-pointer">
                        Create an account for faster future bookings
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button onClick={prevStep} variant="outline" size="lg" className="gap-2">
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                onClick={nextStep}
                disabled={!formData.address || !formData.zip || !formData.name || !formData.phone || !formData.email}
                size="lg"
                className="gap-2"
              >
                Continue <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 5: Review & Payment */}
        {step === 5 && (
          <div className="space-y-6 animate-fade-in">
            <Card>
              <CardHeader>
                <CardTitle>Review & Payment</CardTitle>
                <CardDescription>Confirm your booking details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Booking Summary */}
                <div className="bg-muted/30 rounded-lg p-4 space-y-3">
                  <h3 className="font-semibold">Booking Summary</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Service:</span>
                      <span className="font-medium">
                        {services.find(s => s.id === formData.service)?.name}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Date & Time:</span>
                      <span className="font-medium">
                        {formData.isExpress ? "Express (Within 2 hours)" : `${formData.date} at ${formData.timeSlot}`}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Location:</span>
                      <span className="font-medium">{formData.city}, {formData.state}</span>
                    </div>
                    <div className="border-t pt-2 mt-2 flex justify-between font-semibold">
                      <span>Estimated Price:</span>
                      <span className="text-primary">
                        {services.find(s => s.id === formData.service)?.price}
                        {formData.isExpress && " + ₹299"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 text-sm">
                    <BadgeCheck className="h-5 w-5 text-primary" />
                    <span>Background-checked technician</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Shield className="h-5 w-5 text-primary" />
                    <span>Fixed price guarantee</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock3 className="h-5 w-5 text-primary" />
                    <span>Same-day service</span>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-4">
                  <Label>Payment Method</Label>
                  <div className="p-4 rounded-lg border border-primary bg-primary/10">
                    <div className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="w-3 h-3 rounded-full bg-primary" />
                      </div>
                      <div>
                        <p className="font-medium">Pay After Service</p>
                        <p className="text-sm text-muted-foreground">Payment will be collected after service completion</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-muted/50 rounded-lg border border-border">
                    <p className="text-sm text-muted-foreground">
                      💳 <strong>Secure Payment:</strong> Payment processing will be integrated with a PCI-compliant gateway (Stripe/Razorpay) in the next update. For now, payment is collected after service completion.
                    </p>
                  </div>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={formData.termsAgreed}
                    onChange={(e) => updateFormData("termsAgreed", e.target.checked)}
                    className="rounded border-border mt-1"
                  />
                  <Label htmlFor="terms" className="cursor-pointer text-sm">
                    I agree to the terms of service and privacy policy
                  </Label>
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between">
              <Button onClick={prevStep} variant="outline" size="lg" className="gap-2">
                <ChevronLeft className="h-4 w-4" /> Back
              </Button>
              <Button
                onClick={handleConfirmBooking}
                disabled={!formData.termsAgreed || isLoading}
                size="lg"
                className="gap-2"
              >
                {isLoading ? "Processing..." : "Confirm Booking"}
              </Button>
            </div>
          </div>
        )}

        {/* Step 6: Confirmation */}
        {step === 6 && (
          <div className="space-y-6 animate-fade-in">
            <Card className="border-primary/50">
              <CardContent className="pt-6">
                <div className="text-center space-y-4 mb-6">
                  <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                    <Check className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
                    <p className="text-muted-foreground">Booking ID: {bookingId}</p>
                  </div>
                </div>

                {/* Technician Card */}
                <div className="bg-muted/30 rounded-lg p-4 space-y-4">
                  <h3 className="font-semibold">Your Technician</h3>
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
                      <User className="h-8 w-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">Rajesh Kumar</h4>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                        <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                        <span>4.9 (127 reviews)</span>
                      </div>
                      <p className="text-sm">Specialized in {services.find(s => s.id === formData.service)?.name}</p>
                    </div>
                  </div>

                  {formData.isExpress && (
                    <div className="bg-accent/10 border border-accent/30 rounded-lg p-3 flex items-center gap-2">
                      <Navigation className="h-5 w-5 text-accent" />
                      <div>
                        <div className="font-semibold text-sm">Technician en route</div>
                        <div className="text-xs text-muted-foreground">Estimated arrival: 45 minutes</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6">
                  <Button variant="outline" className="gap-2" onClick={handleCallTechnician}>
                    <Phone className="h-4 w-4" />
                    Call Technician
                  </Button>
                  <Button variant="outline" className="gap-2" onClick={handleReschedule}>
                    <Calendar className="h-4 w-4" />
                    Reschedule
                  </Button>
                  <Button variant="destructive" className="gap-2" onClick={() => setShowCancelDialog(true)}>
                    Cancel Booking
                  </Button>
                </div>

                {/* Cancel Confirmation Dialog */}
                <AlertDialog open={showCancelDialog} onOpenChange={setShowCancelDialog}>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Cancel Booking?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Are you sure you want to cancel this booking? This action cannot be undone.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Keep Booking</AlertDialogCancel>
                      <AlertDialogAction onClick={handleCancelBooking} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                        Yes, Cancel
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>

                {/* Confirmation Message */}
                <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold mb-1">Confirmation email sent</p>
                      <p className="text-muted-foreground">
                        We've sent booking details to {formData.email}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <Link to="/">
                <Button size="lg">Return to Home</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookService;