import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Code, 
  BarChart3, 
  Brain, 
  Database, 
  Smartphone, 
  Bot,
  ArrowRight
} from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Application Development",
    description: "Custom web applications built with modern technologies like React, Node.js, and cloud platforms.",
    features: ["Responsive Design", "Performance Optimization", "Scalable Architecture"]
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description: "Transform your data into actionable insights with advanced analytics and visualization tools.",
    features: ["Business Intelligence", "Real-time Dashboards", "Predictive Analytics"]
  },
  {
    icon: Brain,
    title: "Data Science Solutions",
    description: "Machine learning models and AI algorithms to solve complex business problems.",
    features: ["ML Model Development", "Statistical Analysis", "Data Mining"]
  },
  {
    icon: Database,
    title: "Data Engineering",
    description: "Build robust data pipelines and infrastructure for efficient data processing and storage.",
    features: ["ETL Pipelines", "Data Warehousing", "Cloud Migration"]
  },
  {
    icon: Bot,
    title: "AI Project Development",
    description: "End-to-end AI solutions including chatbots, automation, and intelligent systems.",
    features: ["AI Chatbots", "Process Automation", "NLP Solutions"]
  },
  {
    icon: Smartphone,
    title: "AI Consulting",
    description: "Strategic guidance on implementing AI solutions in your business processes.",
    features: ["AI Strategy", "Technology Assessment", "Implementation Planning"]
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gradient-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive IT solutions tailored to drive your business forward in the digital age
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-gradient-card border-border/50 hover:shadow-card transition-smooth group">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center mb-4 group-hover:shadow-glow transition-smooth">
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <CardTitle className="text-xl text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="ghost" className="w-full group">
                  Learn More
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;