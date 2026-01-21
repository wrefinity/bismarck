import { Linkedin, Twitter, Youtube, Mail } from "lucide-react";

const Footer = () => {
  const footerLinks = {
    services: [
      { name: "Machine Learning", href: "#" },
      { name: "Data Analytics", href: "#" },
      { name: "AI Strategy", href: "#" },
      { name: "Process Automation", href: "#" },
    ],
    company: [
      { name: "About Us", href: "#about" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" },
      { name: "Contact", href: "#" },
    ],
    resources: [
      { name: "Insights", href: "#insights" },
      { name: "Case Studies", href: "#" },
      { name: "Webinars", href: "#" },
      { name: "Documentation", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Linkedin, href: "#", label: "LinkedIn" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Youtube, href: "#", label: "YouTube" },
    { icon: Mail, href: "mailto:udbismarck@yahoo.com", label: "Email" },
  ];

  return (
    <footer className="bg-card border-t border-border/50">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-display font-bold text-gradient">
                Bismarcktech.ai
              </span>
            </a>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              Transforming businesses through the power of artificial intelligence.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8 border-t border-border/50">
          <div className="text-sm text-muted-foreground">
            Suite 05, 3rd Floor, GrandSquare Plaza, CBD Abuja
          </div>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <a href="tel:+234-8037029435" className="hover:text-foreground transition-colors">
              +234-8037029435
            </a>
            <span className="text-border">|</span>
            <a href="tel:+234-9025547369" className="hover:text-foreground transition-colors">
              +234-9025547369
            </a>
            <span className="text-border">|</span>
            <a href="mailto:udbismarck@yahoo.com" className="hover:text-foreground transition-colors">
              udbismarck@yahoo.com
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-8 mt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Bismarck Technologies Limited. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
