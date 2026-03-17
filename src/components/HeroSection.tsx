import { useState } from "react";
import { Button } from "../components/ui/button";
import { ArrowRight, Play } from "lucide-react";
import heroBg from "../assets/hero-bg.jpg";
import ARIADemoModal from "./aria/ARIADemoModal";

const HeroSection = () => {
  const [showDemo, setShowDemo] = useState(false);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="AI visualization"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-glow" />
      </div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Tagline */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-8 animate-fade-up"
            style={{ animationDelay: "0.1s" }}
          >
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              AI-Powered Business Transformation
            </span>
          </div>

          {/* Main Headline */}
          <h1 
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            Unlock the Power of{" "}
            <span className="text-gradient">Artificial Intelligence</span>{" "}
            for Your Business
          </h1>

          {/* Subheadline */}
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up"
            style={{ animationDelay: "0.3s" }}
          >
            We combine cutting-edge AI technology with deep industry expertise 
            to deliver transformative solutions that drive measurable results.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button variant="hero" size="xl">
              Start Your AI Journey
              <ArrowRight className="ml-2" />
            </Button>
            <Button variant="heroOutline" size="xl" onClick={() => setShowDemo(true)}>
              <Play className="mr-2" size={18} />
              Watch Demo
            </Button>
          </div>

          {/* Stats */}
          <div 
            className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-border/30 animate-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { value: "10", label: "AI Models Deployed" },
              { value: "98%", label: "Client Satisfaction" },
              { value: "$1M+", label: "Value Generated" },
              { value: "12", label: "Industries Served" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-gradient mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {showDemo && <ARIADemoModal onClose={() => setShowDemo(false)} />}
    </section>
  );
};

export default HeroSection;
