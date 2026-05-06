import { Card } from "@/components/ui/card";
import { 
  Wrench, 
  Zap, 
  Droplets, 
  Laptop, 
  AirVent, 
  Car,
  Home,
  Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

const services = [
  { icon: Zap, title: "Electrical", description: "Wiring, fixtures, and electrical repairs", color: "text-amber-500" },
  { icon: Droplets, title: "Plumbing", description: "Pipes, leaks, and drainage solutions", color: "text-blue-500" },
  { icon: Laptop, title: "Computer Repair", description: "Hardware and software troubleshooting", color: "text-purple-500" },
  { icon: AirVent, title: "AC Service", description: "Installation, repair, and maintenance", color: "text-cyan-500" },
  { icon: Car, title: "Vehicle Repair", description: "Auto diagnostics and mechanical work", color: "text-red-500" },
  { icon: Home, title: "Home Renovation", description: "Painting, carpentry, and remodeling", color: "text-orange-500" },
  { icon: Wrench, title: "Appliance Fix", description: "Washing machines, refrigerators, and more", color: "text-green-500" },
  { icon: Smartphone, title: "Mobile Repair", description: "Screen, battery, and component replacement", color: "text-pink-500" },
];

interface ServicesProps {
  selectedService?: string | null;
  onSelectService?: (service: string) => void;
}

const Services = ({ selectedService, onSelectService }: ServicesProps) => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-5xl font-bold">Services We Offer</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From electrical to plumbing, computer repair to AC service — 
            we've got all your needs covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isSelected = selectedService === service.title;
            return (
              <Card 
                key={index}
                onClick={() => onSelectService?.(service.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectService?.(service.title);
                  }
                }}
                className={cn(
                  "p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 cursor-pointer group bg-card border-border",
                  isSelected && "ring-2 ring-primary shadow-xl -translate-y-1 border-primary"
                )}
              >
                <div className={`inline-flex p-3 rounded-lg bg-muted/50 mb-4 group-hover:scale-110 transition-transform ${service.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
