import { Card } from "@/components/ui/card";
import { Search, UserCheck, MapPin, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Choose Service",
    description: "Select from our wide range of professional services based on your needs."
  },
  {
    icon: UserCheck,
    title: "Get Matched",
    description: "We instantly connect you with the nearest verified technician available."
  },
  {
    icon: MapPin,
    title: "Track Live",
    description: "Watch in real-time as your technician heads to your location."
  },
  {
    icon: CheckCircle,
    title: "Job Done",
    description: "Service completed! Rate your experience and pay securely through the app."
  }
];

const HowItWorks = () => {
  return (
    <section className="py-20">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get expert help in just four simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection Lines */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent opacity-20" 
               style={{ width: 'calc(100% - 8rem)', marginLeft: '4rem' }} />
          
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card 
                key={index}
                className="relative p-6 text-center hover:shadow-xl transition-all duration-300 bg-card border-border group"
              >
                <div className="relative">
                  <div className="inline-flex p-4 rounded-full bg-gradient-to-br from-primary to-secondary mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
