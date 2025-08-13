import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Award, Users, Zap } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
              About WiSoft Tech Solution
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Leading the digital transformation with innovative IT solutions and AI expertise
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">
                Meet Aswin Kumar R
                <span className="block text-primary">CEO, Founder & Lead Consultant</span>
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With 1 year of experience in the IT industry, I specialize in building practical and innovative solutions that connect technology with real-world needs. Skilled in AI, data science, and analytics, I am passionate about solving challenges, optimizing processes, and delivering impactful results.
              </p>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                From web application development to advanced AI implementations, I work 
                closely with clients to understand their unique challenges and deliver 
                solutions that exceed expectations.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">Nagercoil, Kanyakumari</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">+91 7538886833</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">ashvinz.zohomail.in</span>
                </div>
              </div>
              
              <Button variant="hero" size="lg">
                Get In Touch
              </Button>
            </div>

            <div className="space-y-6">
              <Card className="bg-gradient-card border-border/50 hover:shadow-card transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">Expertise</h4>
                  </div>
                  <p className="text-muted-foreground">
                    Specialized in AI, Data Science, Web Development, and Digital Transformation
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-border/50 hover:shadow-card transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">Client-Focused</h4>
                  </div>
                  <p className="text-muted-foreground">
                    Personalized approach ensuring every solution is tailored to your specific needs
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-card border-border/50 hover:shadow-card transition-smooth">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center mr-4">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">Innovation</h4>
                  </div>
                  <p className="text-muted-foreground">
                    Staying ahead with latest technologies and industry best practices
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;