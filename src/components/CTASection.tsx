import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

const CTASection = () => {
  return (
    <section className="py-20">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Customer CTA */}
          <Card className="relative overflow-hidden p-8 md:p-12 bg-gradient-to-br from-primary to-primary/80 border-none text-primary-foreground">
            <div className="relative z-10 space-y-6">
              <div className="inline-block rounded-lg bg-primary-foreground/20 px-3 py-1 text-sm">
                For Customers
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">
                Need a Quick Fix?
              </h3>
              <p className="text-primary-foreground/90 text-lg">
                Book a verified technician in minutes and get your problems solved professionally.
              </p>
              <Link to="/book-service">
                <Button size="lg" variant="secondary" className="group">
                  Book Now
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
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-foreground/10 rounded-full -mr-32 -mt-32 blur-3xl" />
          </Card>

          {/* Technician CTA */}
          <Card className="relative overflow-hidden p-8 md:p-12 bg-gradient-to-br from-secondary to-secondary/80 border-none text-secondary-foreground">
            <div className="relative z-10 space-y-6">
              <div className="inline-block rounded-lg bg-secondary-foreground/20 px-3 py-1 text-sm">
                For Technicians
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">
                Grow Your Business
              </h3>
              <p className="text-secondary-foreground/90 text-lg">
                Join our network of professionals and connect with customers looking for your skills.
              </p>
              <Link to="/join-technician">
                <Button size="lg" className="bg-secondary-foreground text-secondary hover:bg-secondary-foreground/90 group">
                  Join Now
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
            </div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary-foreground/10 rounded-full -ml-32 -mb-32 blur-3xl" />
          </Card>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
