import { Award, Users, Globe, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Award,
    title: "Excellence",
    description: "We pursue the highest standards in everything we do.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work alongside our clients as true partners.",
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Local expertise with worldwide perspective.",
  },
  {
    icon: TrendingUp,
    title: "Impact",
    description: "We measure success by the value we create.",
  },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-card relative">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
              About Us
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Pioneering the Future of{" "}
              <span className="text-gradient">AI Consulting</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Bismarcktech.ai is a leading artificial intelligence consulting firm 
              dedicated to helping organizations harness the transformative power 
              of AI. Founded by industry veterans with decades of combined experience, 
              we bring together world-class talent and cutting-edge technology.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our mission is simple: to democratize AI and enable every organization 
              to compete in the intelligent economy. We do this by combining deep 
              technical expertise with strategic business acumen.
            </p>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg bg-muted/50 border border-border/50"
                >
                  <value.icon className="w-6 h-6 text-primary mb-2" />
                  <h4 className="font-semibold text-foreground mb-1">
                    {value.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 rounded-3xl blur-3xl" />
            <div className="relative bg-gradient-to-br from-muted to-card rounded-3xl p-8 border border-border/50">
              <div className="space-y-6">
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">15+</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Years of Experience</div>
                    <div className="text-sm text-muted-foreground">Industry leadership</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">200+</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">AI Specialists</div>
                    <div className="text-sm text-muted-foreground">World-class talent</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 bg-background/50 rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center">
                    <span className="text-xl font-bold text-primary-foreground">30+</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground">Countries</div>
                    <div className="text-sm text-muted-foreground">Global presence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
