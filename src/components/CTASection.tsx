import { Button } from "../components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-primary opacity-10 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Transform Your Business with{" "}
            <span className="text-gradient">AI</span>?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
            Let's discuss how Bismarcktech.ai can help you unlock new opportunities 
            and drive sustainable growth through intelligent solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="hero" size="xl">
              Schedule a Consultation
              <ArrowRight className="ml-2" />
            </Button>
            <Button variant="heroOutline" size="xl" asChild>
              <a
                href="https://wa.me/2348037029435?text=Hello%2C%20I%27d%20like%20to%20learn%20more%20about%20your%20AI%20services."
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2" size={18} />
                Chat with Us
              </a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 pt-10 border-t border-border/30">
            <p className="text-sm text-muted-foreground mb-6">
              Trusted by leading organizations worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
              {["Fortune 500", "Tech Giants", "Healthcare Leaders", "Financial Institutions", "Government Agencies"].map(
                (client, index) => (
                  <span
                    key={index}
                    className="text-sm font-semibold text-muted-foreground tracking-wider"
                  >
                    {client}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
