import { Helmet } from "react-helmet-async";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import ServicesSection from "../components/ServicesSection";
import InsightsSection from "../components/InsightsSection";
import AboutSection from "../components/AboutSection";
import SolutionsSection from "../components/SolutionsSection";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Bismarcktech.ai | Leading AI Consulting & Business Transformation</title>
        <meta 
          name="description" 
          content="Bismarcktech.ai is a premier AI consulting firm helping organizations unlock the power of artificial intelligence. From strategy to implementation, we deliver transformative AI solutions." 
        />
        <meta name="keywords" content="AI consulting, artificial intelligence, machine learning, business transformation, data analytics, AI strategy" />
        <meta property="og:title" content="Bismarcktech.ai | Leading AI Consulting & Business Transformation" />
        <meta property="og:description" content="Transform your business with cutting-edge AI solutions. Bismarcktech.ai delivers enterprise-grade artificial intelligence consulting." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://bismarcktech.ai" />
      </Helmet>

      <main className="min-h-screen bg-background">
        <Navbar />
        <HeroSection />
        <ServicesSection />
        <SolutionsSection />
        <AboutSection />
        <InsightsSection />
        <CTASection />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
};

export default Index;