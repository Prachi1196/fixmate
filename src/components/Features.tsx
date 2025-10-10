import { Card } from "@/components/ui/card";
import { Shield, Clock, CreditCard, Star, Users, Headphones } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Professionals",
    description: "All technicians are thoroughly vetted and certified for your safety."
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Get help when you need it with our rapid response guarantee."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-grade security."
  },
  {
    icon: Star,
    title: "Quality Assured",
    description: "Rated 4.8/5 by thousands of satisfied customers."
  },
  {
    icon: Users,
    title: "Large Network",
    description: "5,000+ technicians covering all major cities."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our customer support team is always here to help."
  }
];

const Features = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">
            Why Choose FixMate?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the difference with our commitment to quality and customer satisfaction
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-6 hover:shadow-lg transition-all duration-300 bg-card border-border group"
              >
                <div className="flex items-start gap-4">
                  <div className="inline-flex p-3 rounded-lg bg-primary/10 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground text-sm">{feature.description}</p>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
