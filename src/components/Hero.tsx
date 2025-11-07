import { Button } from "@/components/ui/button";
import { Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-background.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Professional technician at work" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-3xl space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm">
            <Wrench className="h-4 w-4" />
            <span>Trusted by 50,000+ customers</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            <span className="text-primary font-extrabold">Licensed</span> Technicians At Your Door Within{" "}
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-gradient">
              2 Hours
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl flex flex-wrap items-center gap-2">
            <span>Fixed prices</span>
            <span className="text-primary">•</span>
            <span>No hidden charges</span>
            <span className="text-primary">•</span>
            <span>Background-checked professionals</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link to="/book-service">
              <Button size="xl" variant="gradient" className="group">
                Book a Service
                <svg
                  className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </Button>
            </Link>
            
            <Link to="/join-technician">
              <Button size="xl" variant="outline">
                Join as Technician
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 pt-8">
            <div>
              <div className="text-3xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Customers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary">5K+</div>
              <div className="text-sm text-muted-foreground">Verified Technicians</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-accent">4.8★</div>
              <div className="text-sm text-muted-foreground">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
