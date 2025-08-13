import { Bot, MapPin, Phone, Mail, ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="text-2xl font-bold">Wisoft Tech Solution</span>
            </div>
            <p className="text-primary-foreground/80 text-sm">
              Transforming businesses with innovative AI and technology solutions.
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Services</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>Web Development</li>
              <li>Data Analytics</li>
              <li>Data Science</li>
              <li>Data Engineering</li>
              <li>AI Solutions</li>
              <li>IT Consulting</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
          <h4 className="text-lg font-semibold">Contact</h4>
          <div className="space-y-3 text-sm text-primary-foreground/80">
          <div className="flex items-center space-x-2">
          <MapPin className="w-4 h-4" />
           <span>Nagercoil, Tamil Nadu</span>
          </div>
          <div className="flex items-center space-x-2">
          <Phone className="w-4 h-4" />
          <a
          href="tel:+917538886833"
          className="hover:underline"
          >
          +91 7538886833
          </a>
          </div>
          <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4" />
          <a
          href="mailto:ashvinz.zohomail.in"
          className="hover:underline"
          > 
          ashvinz.zohomail.in
          </a>
          </div>
          </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><a href="#home" className="hover:text-white transition-smooth">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-smooth">Services</a></li>
              <li><a href="#about" className="hover:text-white transition-smooth">About</a></li>
              <li><a href="#contact" className="hover:text-white transition-smooth">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-primary-foreground/60">
            © 2025 Wisoft Tech Solutions. All rights reserved.
          </p>
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollToTop}
            className="text-primary-foreground hover:bg-white/10 mt-4 md:mt-0"
          >
            <ArrowUp className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;