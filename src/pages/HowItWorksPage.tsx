import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Search, UserCheck, MapPin, CheckCircle, Clock, Shield, CreditCard } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Service",
    description: "Select from our wide range of professional services based on your needs.",
    details: "Browse through our service categories, read descriptions, and pick the one that matches your requirements. You can even describe your specific issue for better matching."
  },
  {
    icon: UserCheck,
    title: "Get Matched",
    description: "We instantly connect you with the nearest verified technician available.",
    details: "Our smart algorithm finds the best-rated technician near you who's available at your preferred time. All our technicians are background-checked and verified."
  },
  {
    icon: MapPin,
    title: "Track Live",
    description: "Watch in real-time as your technician heads to your location.",
    details: "Get real-time updates via SMS and app notifications. See your technician's exact location and estimated arrival time. Chat directly if you have any questions."
  },
  {
    icon: CheckCircle,
    title: "Job Done",
    description: "Service completed! Rate your experience and pay securely through the app.",
    details: "Pay only after the job is completed to your satisfaction. Choose from multiple payment options. Rate your technician to help others make informed decisions."
  }
];

const benefits = [
  {
    icon: Clock,
    title: "2-Hour Response",
    description: "Express service available for urgent repairs"
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "100% satisfaction or money-back guarantee"
  },
  {
    icon: CreditCard,
    title: "Transparent Pricing",
    description: "No hidden charges, fixed pricing upfront"
  }
];

const HowItWorksPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold">
                How It Works
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Get expert help in just four simple steps. It's fast, secure, and hassle-free.
              </p>
            </div>
          </div>
        </section>

        {/* Steps Section */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="space-y-16">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isEven = index % 2 === 0;
                
                return (
                  <div 
                    key={index}
                    className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 lg:gap-12`}
                  >
                    <div className="flex-1">
                      <Card className="p-8 lg:p-12 bg-card border-border">
                        <div className="flex items-start gap-6">
                          <div className="relative">
                            <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-primary to-secondary">
                              <Icon className="h-8 w-8 text-primary-foreground" />
                            </div>
                            <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">
                              {index + 1}
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                            <p className="text-lg text-muted-foreground mb-4">{step.description}</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{step.details}</p>
                          </div>
                        </div>
                      </Card>
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="w-full max-w-md aspect-video bg-muted/30 rounded-lg flex items-center justify-center">
                        <Icon className="h-24 w-24 text-primary/20" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Why Choose Our Process?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <Card key={index} className="p-6 text-center bg-card border-border">
                    <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                    <p className="text-muted-foreground">{benefit.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground">
                Book your service now and experience the difference
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate('/book-service')}
                className="bg-primary hover:bg-primary/90"
              >
                Book a Service
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default HowItWorksPage;
