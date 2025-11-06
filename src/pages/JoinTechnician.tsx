import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { Wrench, Upload, X, Loader2 } from "lucide-react";
import { z } from "zod";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SERVICE_TYPES = [
  "Electrician",
  "Plumber",
  "Carpenter",
  "Mechanic",
  "Painter",
  "AC Repair",
  "Cleaner"
];

const technicianSchema = z.object({
  fullName: z.string().trim().min(2, "Name must be at least 2 characters").max(100, "Name too long"),
  mobileNumber: z.string().trim().regex(/^[0-9]{10,15}$/, "Enter a valid phone number (10-15 digits)"),
  email: z.string().trim().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  serviceType: z.string().min(1, "Please select a service type"),
  experienceYears: z.number().min(0, "Experience must be 0 or more").max(50, "Experience seems too high"),
  location: z.string().trim().min(2, "Location required").max(200, "Location too long"),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters").max(500, "Bio too long"),
  hourlyRate: z.number().min(1, "Hourly rate must be at least 1").max(10000, "Rate seems too high"),
});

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
  
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [profilePhotoPreview, setProfilePhotoPreview] = useState<string>("");
  const [sampleWorkImages, setSampleWorkImages] = useState<File[]>([]);
  const [sampleWorkPreviews, setSampleWorkPreviews] = useState<string[]>([]);

  const handleProfilePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Profile photo must be less than 5MB");
        return;
      }
      if (!file.type.startsWith('image/')) {
        toast.error("Please upload an image file");
        return;
      }
      setProfilePhoto(file);
      setProfilePhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleSampleWorkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (files.length + sampleWorkImages.length > 10) {
      toast.error("Maximum 10 sample work images allowed");
      return;
    }
    
    const validFiles = files.filter(file => {
      if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} is too large (max 5MB)`);
        return false;
      }
      if (!file.type.startsWith('image/')) {
        toast.error(`${file.name} is not an image`);
        return false;
      }
      return true;
    });
    
    setSampleWorkImages(prev => [...prev, ...validFiles]);
    validFiles.forEach(file => {
      setSampleWorkPreviews(prev => [...prev, URL.createObjectURL(file)]);
    });
  };

  const removeSampleWork = (index: number) => {
    setSampleWorkImages(prev => prev.filter((_, i) => i !== index));
    setSampleWorkPreviews(prev => prev.filter((_, i) => i !== index));
  };

  const uploadImage = async (file: File, userId: string, type: 'profile' | 'sample', index?: number): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${type}_${Date.now()}_${index || 0}.${fileExt}`;
    
    const { error: uploadError, data } = await supabase.storage
      .from('technician-images')
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false
      });

    if (uploadError) throw uploadError;
    
    const { data: { publicUrl } } = supabase.storage
      .from('technician-images')
      .getPublicUrl(fileName);
    
    return publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Validate form data
      const validatedData = technicianSchema.parse({
        ...formData,
        experienceYears: parseInt(formData.experienceYears) || 0,
        hourlyRate: parseFloat(formData.hourlyRate) || 0,
      });

      if (!profilePhoto) {
        toast.error("Profile photo is required");
        return;
      }

      if (sampleWorkImages.length === 0) {
        toast.error("Please upload at least one sample work image");
        return;
      }

      setLoading(true);

      // Step 1: Create user account
      await signUpWithEmail(validatedData.email, validatedData.password, validatedData.fullName);
      
      // Get the newly created user
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        throw new Error("Failed to create user account");
      }

      // Step 2: Upload profile photo
      const profilePhotoUrl = await uploadImage(profilePhoto, user.id, 'profile');

      // Step 3: Upload sample work images
      const sampleWorkUrls = await Promise.all(
        sampleWorkImages.map((file, index) => uploadImage(file, user.id, 'sample', index))
      );

      // Step 4: Create technician profile
      const { error: technicianError } = await supabase
        .from('technicians')
        .insert({
          user_id: user.id,
          full_name: validatedData.fullName,
          mobile_number: validatedData.mobileNumber,
          business_name: validatedData.fullName,
          bio: validatedData.bio,
          profile_picture: profilePhotoUrl,
          services: [validatedData.serviceType],
          experience_years: validatedData.experienceYears,
          location: validatedData.location,
          hourly_rate: validatedData.hourlyRate,
          sample_work_images: sampleWorkUrls,
          is_active: true,
          is_verified: false,
        });

      if (technicianError) throw technicianError;

      toast.success("Registration successful! Your profile has been created.");
      
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (error: any) {
      console.error('Registration error:', error);
      
      if (error instanceof z.ZodError) {
        error.errors.forEach(err => {
          toast.error(err.message);
        });
      } else {
        toast.error(error.message || "Failed to complete registration");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Wrench className="h-10 w-10 text-primary" />
              <h1 className="text-4xl font-bold text-foreground">Join as Technician</h1>
            </div>
            <p className="text-muted-foreground">
              Create your professional profile and start connecting with customers
            </p>
          </div>

          <div className="bg-card rounded-lg shadow-lg border border-border p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Personal Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      placeholder="John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="mobileNumber">Mobile Number *</Label>
                    <Input
                      id="mobileNumber"
                      type="tel"
                      placeholder="1234567890"
                      value={formData.mobileNumber}
                      onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password *</Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="Min. 6 characters"
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      required
                      minLength={6}
                    />
                  </div>
                </div>
              </div>

              {/* Professional Details */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Professional Details</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="serviceType">Service Type *</Label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                      required
                    >
                      <SelectTrigger id="serviceType">
                        <SelectValue placeholder="Select service" />
                      </SelectTrigger>
                      <SelectContent>
                        {SERVICE_TYPES.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="experienceYears">Years of Experience *</Label>
                    <Input
                      id="experienceYears"
                      type="number"
                      min="0"
                      max="50"
                      placeholder="5"
                      value={formData.experienceYears}
                      onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hourlyRate">Hourly Rate ($) *</Label>
                    <Input
                      id="hourlyRate"
                      type="number"
                      min="1"
                      step="0.01"
                      placeholder="50"
                      value={formData.hourlyRate}
                      onChange={(e) => setFormData({ ...formData, hourlyRate: e.target.value })}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location / Area *</Label>
                  <Input
                    id="location"
                    placeholder="New York, NY"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Short Bio *</Label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about your experience and expertise..."
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    required
                    className="min-h-[100px]"
                    maxLength={500}
                  />
                  <p className="text-xs text-muted-foreground">{formData.bio.length}/500 characters</p>
                </div>
              </div>

              {/* Images */}
              <div className="space-y-4">
                <h2 className="text-xl font-semibold text-foreground">Images</h2>
                
                {/* Profile Photo */}
                <div className="space-y-2">
                  <Label htmlFor="profilePhoto">Profile Photo *</Label>
                  <div className="flex items-start gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => document.getElementById('profilePhoto')?.click()}
                      className="flex items-center gap-2"
                    >
                      <Upload className="h-4 w-4" />
                      Choose Photo
                    </Button>
                    <input
                      id="profilePhoto"
                      type="file"
                      accept="image/*"
                      onChange={handleProfilePhotoChange}
                      className="hidden"
                    />
                    {profilePhotoPreview && (
                      <div className="relative">
                        <img
                          src={profilePhotoPreview}
                          alt="Profile preview"
                          className="w-24 h-24 object-cover rounded-lg border-2 border-border"
                        />
                        <Button
                          type="button"
                          size="icon"
                          variant="destructive"
                          className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                          onClick={() => {
                            setProfilePhoto(null);
                            setProfilePhotoPreview("");
                          }}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">Max 5MB, JPG/PNG/WEBP</p>
                </div>

                {/* Sample Work Images */}
                <div className="space-y-2">
                  <Label htmlFor="sampleWork">Sample Work Images * (Max 10)</Label>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => document.getElementById('sampleWork')?.click()}
                    className="flex items-center gap-2"
                    disabled={sampleWorkImages.length >= 10}
                  >
                    <Upload className="h-4 w-4" />
                    Add Images ({sampleWorkImages.length}/10)
                  </Button>
                  <input
                    id="sampleWork"
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={handleSampleWorkChange}
                    className="hidden"
                  />
                  
                  {sampleWorkPreviews.length > 0 && (
                    <div className="grid grid-cols-3 md:grid-cols-5 gap-4 mt-4">
                      {sampleWorkPreviews.map((preview, index) => (
                        <div key={index} className="relative">
                          <img
                            src={preview}
                            alt={`Sample work ${index + 1}`}
                            className="w-full h-24 object-cover rounded-lg border-2 border-border"
                          />
                          <Button
                            type="button"
                            size="icon"
                            variant="destructive"
                            className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                            onClick={() => removeSampleWork(index)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">Max 5MB per image, JPG/PNG/WEBP</p>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full"
                  size="lg"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Creating your profile...
                    </>
                  ) : (
                    "Complete Registration"
                  )}
                </Button>
              </div>

              <p className="text-center text-sm text-muted-foreground">
                By registering, you agree to our{" "}
                <button type="button" className="text-primary hover:underline">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button type="button" className="text-primary hover:underline">
                  Privacy Policy
                </button>
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default JoinTechnician;