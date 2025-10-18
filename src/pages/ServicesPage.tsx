import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { 
  Wrench, 
  Zap, 
  Droplets, 
  Laptop, 
  AirVent, 
  Car,
  Home,
  Smartphone,
  CheckCircle
} from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Electrical",
    description: "Professional electrical solutions for your home and business",
    details: "Wiring repairs, fixture installations, circuit breaker issues, electrical upgrades",
    startingPrice: "₹699",
    color: "text-amber-500"
  },
  {
    icon: Droplets,
    title: "Plumbing",
    description: "Expert plumbing services for all your water and drainage needs",
    details: "Pipe repairs, leak fixing, drain cleaning, water heater installation",
    startingPrice: "₹599",
    color: "text-blue-500"
  },
  {
    icon: Laptop,
    title: "Computer Repair",
    description: "Fast and reliable computer repair and maintenance",
    details: "Hardware diagnostics, software troubleshooting, virus removal, data recovery",
    startingPrice: "₹499",
    color: "text-purple-500"
  },
  {
    icon: AirVent,
    title: "AC Service",
    description: "Complete AC installation, repair, and maintenance services",
    details: "AC installation, gas refilling, deep cleaning, preventive maintenance",
    startingPrice: "₹799",
    color: "text-cyan-500"
  },
  {
    icon: Car,
    title: "Vehicle Repair",
    description: "Professional automotive repair and maintenance",
    details: "Engine diagnostics, brake service, oil change, general maintenance",
    startingPrice: "₹899",
    color: "text-red-500"
  },
  {
    icon: Home,
    title: "Home Renovation",
    description: "Transform your space with expert renovation services",
    details: "Painting, carpentry, flooring, interior design, remodeling",
    startingPrice: "₹1,499",
    color: "text-orange-500"
  },
  {
    icon: Wrench,
    title: "Appliance Fix",
    description: "Quick fixes for all your household appliances",
    details: "Washing machines, refrigerators, microwaves, dishwashers",
    startingPrice: "₹599",
    color: "text-green-500"
  },
  {
    icon: Smartphone,
    title: "Mobile Repair",
    description: "Expert mobile and tablet repair services",
    details: "Screen replacement, battery issues, charging port, software problems",
    startingPrice: "₹399",
    color: "text-pink-500"
  }
];

const ServicesPage = () => {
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
                Our Services
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                From electrical to plumbing, computer repair to AC service — 
                we've got all your needs covered with professional, verified technicians.
              </p>
            </div>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-card border-border group"
                  >
                    <div className={`inline-flex p-4 rounded-lg bg-muted/50 mb-4 group-hover:scale-110 transition-transform ${service.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-muted-foreground mb-3">{service.description}</p>
                    <ul className="space-y-1 mb-4">
                      {service.details.split(', ').map((detail, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                          <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex items-center justify-between pt-4 border-t border-border">
                      <div>
                        <span className="text-sm text-muted-foreground">Starting from</span>
                        <p className="text-xl font-bold text-primary">{service.startingPrice}</p>
                      </div>
                      <Button 
                        onClick={() => navigate(`/services/${service.title.toLowerCase().replace(' ', '-')}/technicians`)}
                        className="bg-primary hover:bg-primary/90"
                      >
                        Find Technicians
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Trust Badges */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-sm text-muted-foreground">Licensed & Insured</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">5,000+</div>
                <div className="text-sm text-muted-foreground">Verified Technicians</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">50,000+</div>
                <div className="text-sm text-muted-foreground">Happy Customers</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">4.8/5</div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
