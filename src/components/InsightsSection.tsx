import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, Tag } from "lucide-react";

const insights = [
  {
    category: "Research",
    title: "The State of Enterprise AI Adoption in 2024",
    excerpt:
      "Our comprehensive analysis reveals key trends shaping how organizations are scaling AI initiatives.",
    readTime: "8 min read",
    featured: true,
  },
  {
    category: "Technology",
    title: "Generative AI: Beyond the Hype",
    excerpt:
      "A practical guide to implementing generative AI in enterprise workflows.",
    readTime: "5 min read",
    featured: false,
  },
  {
    category: "Strategy",
    title: "Building AI-Ready Organizations",
    excerpt:
      "Essential capabilities and cultural shifts needed for successful AI transformation.",
    readTime: "6 min read",
    featured: false,
  },
];

const InsightsSection = () => {
  return (
    <section id="insights" className="py-24 bg-gradient-dark relative">
      <div className="absolute inset-0 bg-glow opacity-30" />
      
      <div className="container relative z-10 mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 block">
              Insights
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">
              Latest{" "}
              <span className="text-gradient">Thinking</span>
            </h2>
          </div>
          <Button variant="outline" size="lg">
            View All Insights
            <ArrowRight className="ml-2" size={18} />
          </Button>
        </div>

        {/* Insights Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <article
              key={index}
              className={`group rounded-xl overflow-hidden border border-border/50 hover:border-primary/50 transition-all duration-300 ${
                insight.featured
                  ? "lg:row-span-2 bg-gradient-to-br from-primary/10 to-transparent"
                  : "bg-card"
              }`}
            >
              <div className={`p-8 ${insight.featured ? "h-full flex flex-col" : ""}`}>
                <div className="flex items-center gap-4 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    <Tag size={14} />
                    {insight.category}
                  </span>
                  <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                    <Clock size={14} />
                    {insight.readTime}
                  </span>
                </div>
                
                <h3 className={`font-display font-bold mb-4 text-foreground group-hover:text-gradient transition-all duration-300 ${
                  insight.featured ? "text-2xl md:text-3xl" : "text-xl"
                }`}>
                  {insight.title}
                </h3>
                
                <p className={`text-muted-foreground leading-relaxed ${
                  insight.featured ? "flex-grow text-lg" : ""
                }`}>
                  {insight.excerpt}
                </p>

                <div className="mt-6">
                  <Button variant="ghost" className="group/btn -ml-4">
                    Read Article
                    <ArrowRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InsightsSection;
