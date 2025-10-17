import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Target, Eye, Heart, Award, Users, TrendingUp, MapPin, Phone, Mail } from "lucide-react";

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description: "Your satisfaction and safety are our top priorities in everything we do."
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards of quality and professionalism."
  },
  {
    icon: Users,
    title: "Integrity",
    description: "Transparent pricing, honest service, and ethical business practices."
  },
  {
    icon: TrendingUp,
    title: "Innovation",
    description: "Continuously improving our platform and services for better experiences."
  }
];

const stats = [
  { value: "5+", label: "Years in Business" },
  { value: "5,000+", label: "Verified Technicians" },
  { value: "50,000+", label: "Customers Served" },
  { value: "15+", label: "Cities Covered" }
];

const AboutPage = () => {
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
                About FixMate
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Connecting you with trusted professionals for all your repair and maintenance needs
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    FixMate was founded in 2019 with a simple mission: to make professional repair 
                    and maintenance services accessible, reliable, and hassle-free for everyone.
                  </p>
                  <p>
                    We recognized the challenges people face when trying to find trustworthy technicians 
                    for their homes and businesses. The traditional approach was time-consuming, 
                    unpredictable, and often resulted in disappointment.
                  </p>
                  <p>
                    Today, we've built a thriving community of over 5,000 verified professionals 
                    serving customers across 15 major cities. Our platform has facilitated more than 
                    50,000 successful service appointments, with an average rating of 4.8 out of 5 stars.
                  </p>
                  <p>
                    We're not just a service platform – we're your reliable partner for maintaining 
                    and improving your space, one repair at a time.
                  </p>
                </div>
              </div>
              <div className="bg-muted/30 rounded-lg aspect-video flex items-center justify-center">
                <Users className="h-32 w-32 text-primary/20" />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="p-8 bg-card border-border">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To revolutionize the home services industry by creating a seamless, 
                  trustworthy platform that connects customers with skilled professionals, 
                  ensuring quality service and peace of mind with every interaction.
                </p>
              </Card>
              <Card className="p-8 bg-card border-border">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Eye className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become India's most trusted home services platform, empowering millions 
                  of skilled professionals while making quality service accessible to every 
                  household and business across the country.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Our Core Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <Card key={index} className="p-6 text-center bg-card border-border group hover:shadow-lg transition-shadow">
                    <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Statistics */}
        <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm md:text-base text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Join Our Team */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <Card className="p-8 md:p-12 bg-gradient-to-br from-primary/10 to-secondary/10 border-border">
              <div className="text-center space-y-6 max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold">
                  Join Our Network
                </h2>
                <p className="text-lg text-muted-foreground">
                  Are you a skilled technician looking to grow your business? 
                  Join our network of professionals and get access to thousands of customers.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" className="bg-primary hover:bg-primary/90">
                    Become a Technician
                  </Button>
                  <Button size="lg" variant="outline">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20 bg-muted/30">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
              Get in Touch
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <Card className="p-6 text-center bg-card border-border">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Office</h3>
                <p className="text-sm text-muted-foreground">
                  FixMate Headquarters<br />
                  Nagpur, Maharashtra<br />
                  India
                </p>
              </Card>
              <Card className="p-6 text-center bg-card border-border">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Phone</h3>
                <p className="text-sm text-muted-foreground">
                  Customer Support<br />
                  1800-XXX-XXXX<br />
                  24/7 Available
                </p>
              </Card>
              <Card className="p-6 text-center bg-card border-border">
                <div className="inline-flex p-4 rounded-full bg-primary/10 mb-4">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold mb-2">Email</h3>
                <p className="text-sm text-muted-foreground">
                  support@fixmate.com<br />
                  partners@fixmate.com<br />
                  Response in 24 hrs
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container px-4 md:px-6">
            <div className="text-center space-y-6 max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold">
                Ready to Experience FixMate?
              </h2>
              <p className="text-lg text-muted-foreground">
                Join thousands of satisfied customers and get your repairs done right
              </p>
              <Button 
                size="lg" 
                onClick={() => navigate('/book-service')}
                className="bg-primary hover:bg-primary/90"
              >
                Book a Service Now
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
