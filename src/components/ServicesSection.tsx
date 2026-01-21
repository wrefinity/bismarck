import { Brain, BarChart3, Cpu, Shield, Zap, Database } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "Machine Learning Solutions",
    description:
      "Custom ML models designed for your specific business challenges, from predictive analytics to intelligent automation.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics & Insights",
    description:
      "Transform raw data into actionable insights with our advanced analytics platform and expert consultation.",
  },
  {
    icon: Cpu,
    title: "AI Strategy Consulting",
    description:
      "Develop a comprehensive AI roadmap aligned with your business objectives and market positioning.",
  },
  {
    icon: Shield,
    title: "AI Governance & Ethics",
    description:
      "Implement responsible AI practices with robust governance frameworks and ethical guidelines.",
  },
  {
    icon: Zap,
    title: "Process Automation",
    description:
      "Streamline operations with intelligent automation solutions that reduce costs and increase efficiency.",
  },
  {
    icon: Database,
    title: "Data Infrastructure",
    description:
      "Build scalable data infrastructure optimized for AI workloads and real-time processing.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-gradient-dark relative">
      <div className="absolute inset-0 bg-glow opacity-50" />
      
      <div className="container relative z-10 mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
            Our Services
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
            End-to-End{" "}
            <span className="text-gradient">AI Solutions</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            From strategy to implementation, we provide comprehensive AI services 
            that transform how businesses operate and compete.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl bg-card border border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-glow"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3 text-foreground group-hover:text-gradient transition-all duration-300">
                {service.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
