import { Button } from "../components/ui/button";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const solutions = [
  {
    title: "Enterprise AI Platform",
    description:
      "A unified platform that brings together all your AI capabilities, enabling seamless deployment, monitoring, and governance across your organization.",
    features: [
      "Centralized model management",
      "Real-time performance monitoring",
      "Automated scaling & optimization",
      "Enterprise-grade security",
    ],
    highlight: true,
  },
  {
    title: "Industry-Specific Solutions",
    description:
      "Pre-built AI solutions tailored for specific industries, accelerating time-to-value while maintaining flexibility for customization.",
    features: [
      "Financial services analytics",
      "Healthcare AI diagnostics",
      "Manufacturing optimization",
      "Retail personalization",
    ],
    highlight: false,
  },
];

const SolutionsSection = () => {
  return (
    <section id="solutions" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-glow opacity-30" />
      
      <div className="container relative z-10 mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
            Solutions
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            Accelerate Your{" "}
            <span className="text-gradient">AI Transformation</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our solutions are designed to meet enterprises where they are 
            and scale with their ambitions.
          </p>
        </div>

        {/* Solutions Cards */}
        <div className="grid lg:grid-cols-2 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className={`p-8 md:p-10 rounded-2xl border transition-all duration-300 ${
                solution.highlight
                  ? "bg-gradient-to-br from-primary/10 to-accent/5 border-primary/30 shadow-glow"
                  : "bg-card border-border/50 hover:border-primary/30"
              }`}
            >
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4">
                {solution.title}
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {solution.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {solution.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button variant={solution.highlight ? "hero" : "outline"} size="lg">
                Learn More
                <ArrowRight className="ml-2" size={18} />
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
