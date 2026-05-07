import { Button } from "@/components/ui/button";
import { Wrench, ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

const Hero = () => {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const isTechnician = role === 'technician';

  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden py-20 bg-gradient-to-b from-background to-muted/20">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 -left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 -right-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-700" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary backdrop-blur-sm border border-primary/20 animate-fade-in">
            <Wrench className="h-4 w-4" />
            <span>{isTechnician ? "Technician Portal" : "Professional Repair Services"}</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight animate-slide-up">
            {isTechnician ? (
              <>Grow Your Business <br /><span className="text-primary">Find Local Jobs</span></>
            ) : (
              <>Expert Technicians <br /><span className="text-primary font-extrabold">At Your Door</span></>
            )}
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto flex flex-wrap justify-center items-center gap-4 animate-fade-in delay-300">
            {isTechnician ? (
              <>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-primary" /> Instant Jobs</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-primary" /> Low Fees</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-primary" /> Flexible Work</span>
              </>
            ) : (
              <>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Fixed prices</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Verified Pros</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="h-4 w-4 text-primary" /> Doorstep Service</span>
              </>
            )}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4 animate-slide-up delay-500">
            {isTechnician ? (
              <Button size="lg" onClick={() => navigate('/dashboard')} className="group h-14 px-8 text-lg">
                View My Jobs
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            ) : (
              <>
                <Button 
                  size="lg" 
                  variant="gradient" 
                  onClick={() => navigate('/book-service')}
                  className="group h-14 px-8 text-lg"
                >
                  Book a Service
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
                
                {!user && (
                  <Button 
                    size="lg" 
                    variant="outline" 
                    onClick={() => navigate('/join-technician')}
                    className="h-14 px-8 text-lg"
                  >
                    Become a Worker
                  </Button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
