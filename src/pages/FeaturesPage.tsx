import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Shield, Clock, CreditCard, Star, Users, Headphones, CheckCircle, XCircle } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified Professionals",
    description: "All technicians are thoroughly vetted and certified for your safety.",
    details: "Every technician undergoes rigorous background checks, skill assessments, and regular training to maintain the highest standards of service quality."
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Get help when you need it with our rapid response guarantee.",
    details: "Express service available within 2 hours for urgent repairs. Regular bookings scheduled at your convenience with flexible time slots."
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Multiple payment options with bank-grade security.",
    details: "Pay via credit/debit cards, UPI, net banking, or cash. All transactions are encrypted and secure. Pay only after service completion."
  },
  {
    icon: Star,
    title: "Quality Assured",
    description: "Rated 4.8/5 by thousands of satisfied customers.",
    details: "Customer satisfaction is our top priority. We maintain high quality through regular feedback, monitoring, and continuous improvement."
  },
  {
    icon: Users,
    title: "Large Network",
    description: "5,000+ technicians covering all major cities.",
    details: "Our extensive network ensures quick response times and availability of specialists for all types of services across urban and suburban areas."
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our customer support team is always here to help.",
    details: "Round-the-clock assistance via phone, chat, and email. Get help with bookings, queries, or any issues at any time of the day."
  }
];

const comparison = [
  {
    feature: "Background-checked technicians",
    fixmate: true,
    traditional: false
  },
  {
    feature: "Fixed pricing guarantee",
    fixmate: true,
    traditional: false
  },
  {
    feature: "Real-time tracking",
    fixmate: true,
    traditional: false
  },
  {
    feature: "Multiple payment options",
    fixmate: true,
    traditional: false
  },
  {
    feature: "Money-back guarantee",
    fixmate: true,
    traditional: false
  },
  {
    feature: "24/7 customer support",
    fixmate: true,
    traditional: false
  }
];

const FeaturesPage = () => {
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
                Why Choose FixMate?
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Experience the difference with our commitment to quality and customer satisfaction
              </p>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card 
                    key={index}
                    className="p-6 hover:shadow-xl transition-all duration-300 bg-card border-border group"
                  >
                    <div className="inline-flex p-4 rounded-lg bg-primary/10 mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground mb-3">{feature.description}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.details}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              FixMate vs Traditional Services
            </h2>
            <Card className="max-w-4xl mx-auto overflow-hidden bg-card border-border">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-center p-4 font-semibold text-primary">FixMate</th>
                      <th className="text-center p-4 font-semibold">Traditional</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparison.map((item, index) => (
                      <tr key={index} className="border-b border-border last:border-b-0">
                        <td className="p-4">{item.feature}</td>
                        <td className="p-4 text-center">
                          {item.fixmate ? (
                            <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-6 w-6 text-muted-foreground mx-auto" />
                          )}
                        </td>
                        <td className="p-4 text-center">
                          {item.traditional ? (
                            <CheckCircle className="h-6 w-6 text-green-500 mx-auto" />
                          ) : (
                            <XCircle className="h-6 w-6 text-muted-foreground mx-auto" />
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </section>

        {/* Guarantee Section */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                <Shield className="h-12 w-12 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold">
                Our Guarantee
              </h2>
              <p className="text-lg text-muted-foreground">
                We stand behind our service quality with a 100% satisfaction guarantee. 
                If you're not completely satisfied with the service, we'll make it right or refund your money.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">100%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction Guaranteed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">7 Days</div>
                  <div className="text-sm text-muted-foreground">Service Warranty</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-sm text-muted-foreground">Support Available</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">
                Experience the FixMate Difference
              </h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of satisfied customers who trust us with their repair needs
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate('/book-service')}
                className="bg-primary hover:bg-primary/90"
              >
                Book Your Service Now
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;
