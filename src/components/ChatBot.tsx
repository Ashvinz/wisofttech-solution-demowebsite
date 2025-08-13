import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, Minimize2, MessageCircle } from "lucide-react";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: "bot",
      message: "Hi! I'm Wisoft Tech Solutions AI Assistant. How can I help you with your IT consulting needs today?"
    }
  ]);
  const [inputMessage, setInputMessage] = useState("");

  // Keyword → Conversation mapping
  const qaList: {
    keywords: string[];
    conversation: { role: "user" | "bot"; content: string }[];
  }[] = [
    {
      keywords: ["internship", "training", "courses"],
      conversation: [
        { role: "user", content: "Do you offer internships?" },
        { role: "bot", content: "Yes, we provide internships in web development, data science, AI, and cloud computing." }
      ]
    },
    {
      keywords: ["web development", "website", "web design"],
      conversation: [
        { role: "user", content: "Do you build websites?" },
        { role: "bot", content: "Absolutely! We create responsive, modern, and fast websites tailored to your needs." }
      ]
    },
    {
      keywords: ["mobile app", "android app", "ios app", "application development"],
      conversation: [
        { role: "user", content: "Do you develop mobile apps?" },
        { role: "bot", content: "Yes, we develop Android, iOS, and cross-platform mobile applications." }
      ]
    },
    {
  keywords: ["testimonials", "reviews", "feedback"],
  conversation: [
    { role: "user", content: "Do you have any client testimonials?" },
    { role: "bot", content: "Yes, you can find our client reviews and testimonials on our website's feedback section." }
  ]
},
{
  keywords: ["response time", "reply speed", "support hours"],
  conversation: [
    { role: "user", content: "How fast do you respond to queries?" },
    { role: "bot", content: "We usually reply within 2 hours during business hours, and within 12 hours outside working hours." }
  ]
},
{
  keywords: ["emergency support", "urgent help", "critical issue"],
  conversation: [
    { role: "user", content: "Do you provide emergency IT support?" },
    { role: "bot", content: "Yes, we offer 24/7 emergency IT support for critical business operations." }
  ]
},
{
  keywords: ["data backup", "recovery", "restore data"],
  conversation: [
    { role: "user", content: "Do you provide data backup and recovery services?" },
    { role: "bot", content: "Yes, we offer secure automated backup and disaster recovery solutions." }
  ]
},
{
  keywords: ["maintenance", "software updates", "system check"],
  conversation: [
    { role: "user", content: "Do you provide system maintenance?" },
    { role: "bot", content: "Yes, we offer regular maintenance, performance optimization, and security updates." }
  ]
},
{
  keywords: ["partnership", "collaboration", "business tie-up"],
  conversation: [
    { role: "user", content: "Do you collaborate with other companies?" },
    { role: "bot", content: "Yes, we partner with various tech companies to deliver joint solutions." }
  ]
},
{
  keywords: ["website hosting", "domain registration", "web server"],
  conversation: [
    { role: "user", content: "Do you offer website hosting?" },
    { role: "bot", content: "Yes, we provide reliable website hosting and domain registration services." }
  ]
},
{
  keywords: ["bug fix", "error resolution", "troubleshooting"],
  conversation: [
    { role: "user", content: "Can you fix bugs in my existing software?" },
    { role: "bot", content: "Yes, we offer bug fixing, troubleshooting, and performance optimization services." }
  ]
},
{
  keywords: ["security audit", "cybersecurity check", "vulnerability assessment"],
  conversation: [
    { role: "user", content: "Do you perform security audits?" },
    { role: "bot", content: "Yes, we offer full cybersecurity audits, penetration testing, and vulnerability assessments." }
  ]
},
{
  keywords: ["project timeline", "how long", "completion time"],
  conversation: [
    { role: "user", content: "How long will my project take?" },
    { role: "bot", content: "It depends on the scope, but we provide a detailed timeline before starting the work." }
  ]
},
{
  keywords: ["project cost", "price estimate", "quotation"],
  conversation: [
    { role: "user", content: "How much will my project cost?" },
    { role: "bot", content: "Costs vary based on complexity. We can provide a free quote after discussing requirements." }
  ]
},
{
  keywords: ["mobile apps", "android development", "ios app"],
  conversation: [
    { role: "user", content: "Do you build mobile apps?" },
    { role: "bot", content: "Yes, we develop Android, iOS, and cross-platform mobile applications." }
  ]
},
{
  keywords: ["ui design", "ux design", "interface"],
  conversation: [
    { role: "user", content: "Do you design user interfaces?" },
    { role: "bot", content: "Yes, we offer professional UI/UX design for websites and applications." }
  ]
},
{
  keywords: ["data analytics", "business intelligence", "data insights"],
  conversation: [
    { role: "user", content: "Do you provide data analytics services?" },
    { role: "bot", content: "Yes, we offer data analytics, BI dashboards, and actionable insights." }
  ]
},
{
  keywords: ["ai", "artificial intelligence", "machine learning"],
  conversation: [
    { role: "user", content: "Do you work with AI?" },
    { role: "bot", content: "Yes, we provide AI and ML solutions for automation, prediction, and decision-making." }
  ]
},
{
  keywords: ["cloud services", "aws", "azure", "google cloud"],
  conversation: [
    { role: "user", content: "Do you offer cloud solutions?" },
    { role: "bot", content: "Yes, we provide cloud migration, hosting, and maintenance on AWS, Azure, and Google Cloud." }
  ]
},
{
  keywords: ["seo", "search engine optimization", "ranking"],
  conversation: [
    { role: "user", content: "Do you do SEO?" },
    { role: "bot", content: "Yes, we offer SEO services to improve your website’s search engine ranking." }
  ]
},
{
  keywords: ["digital marketing", "social media marketing", "ads"],
  conversation: [
    { role: "user", content: "Do you handle digital marketing?" },
    { role: "bot", content: "Yes, we manage digital marketing campaigns, including social media and paid ads." }
  ]
},
{
  keywords: ["training programs", "workshops", "skill development"],
  conversation: [
    { role: "user", content: "Do you offer training programs?" },
    { role: "bot", content: "Yes, we conduct corporate training and skill development workshops." }
  ]
},
{
  keywords: ["free trial", "demo", "sample project"],
  conversation: [
    { role: "user", content: "Can I get a free trial?" },
    { role: "bot", content: "Yes, we offer demos and sample projects before full commitment." }
  ]
},
{
  keywords: ["career advice", "guidance", "job tips"],
  conversation: [
    { role: "user", content: "Do you provide career advice?" },
    { role: "bot", content: "Yes, we guide freshers and professionals in career growth and skills." }
  ]
},
{
  keywords: ["team size", "staff", "employees"],
  conversation: [
    { role: "user", content: "How big is your team?" },
    { role: "bot", content: "We have a team of over 50 skilled professionals." }
  ]
},
{
  keywords: ["experience", "how long", "years in business"],
  conversation: [
    { role: "user", content: "How long have you been in business?" },
    { role: "bot", content: "We have been serving clients for over 5 years in the IT industry." }
  ]
},
{
  keywords: ["office address", "location", "where are you based"],
  conversation: [
    { role: "user", content: "Where are you located?" },
    { role: "bot", content: "Our main office is located in Chennai, India." }
  ]
},
{
  keywords: ["working hours", "business hours", "timing"],
  conversation: [
    { role: "user", content: "What are your working hours?" },
    { role: "bot", content: "We work Monday to Saturday, 9 AM to 6 PM IST." }
  ]
},
    {
      keywords: ["ai", "artificial intelligence", "machine learning", "ml"],
      conversation: [
        { role: "user", content: "Do you work with AI?" },
        { role: "bot", content: "Yes! We build AI and machine learning solutions to solve complex business problems." }
      ]
    },
    {
      keywords: ["data science", "data analytics", "big data"],
      conversation: [
        { role: "user", content: "Do you provide data science services?" },
        { role: "bot", content: "Yes, we offer data analysis, predictive modeling, and business intelligence solutions." }
      ]
    },
    {
      keywords: ["cloud", "aws", "azure", "google cloud"],
      conversation: [
        { role: "user", content: "Do you provide cloud solutions?" },
        { role: "bot", content: "We offer cloud migration, deployment, and management services across AWS, Azure, and GCP." }
      ]
    },
    {
      keywords: ["devops", "ci cd", "automation"],
      conversation: [
        { role: "user", content: "Do you offer DevOps services?" },
        { role: "bot", content: "Yes, we provide CI/CD setup, infrastructure automation, and monitoring services." }
      ]
    },
    {
      keywords: ["seo", "search engine optimization", "digital marketing"],
      conversation: [
        { role: "user", content: "Do you do SEO?" },
        { role: "bot", content: "Yes, we offer SEO, SEM, and complete digital marketing strategies." }
      ]
    },
    {
      keywords: ["cybersecurity", "security", "hacking prevention"],
      conversation: [
        { role: "user", content: "Do you provide cybersecurity services?" },
        { role: "bot", content: "Yes, we offer penetration testing, vulnerability assessments, and security audits." }
      ]
    },
    {
      keywords: ["about", "company info", "who are you"],
      conversation: [
        { role: "user", content: "Tell me about your company." },
        { role: "bot", content: "We are a technology solutions provider specializing in AI, data, and modern software development." }
      ]
    },
    {
      keywords: ["experience", "years", "how long"],
      conversation: [
        { role: "user", content: "How long have you been in business?" },
        { role: "bot", content: "We have over 1 years of experience delivering IT solutions to clients worldwide." }
      ]
    },
    {
      keywords: ["location", "address", "where"],
      conversation: [
        { role: "user", content: "Where are you located?" },
        { role: "bot", content: "We are based in India, serving clients globally." }
      ]
    },
    {
      keywords: ["pricing", "cost", "charges", "fees"],
      conversation: [
        { role: "user", content: "How much do your services cost?" },
        { role: "bot", content: "Pricing depends on the project scope. Contact us for a free quote." }
      ]
    },
    {
      keywords: ["payment", "payment methods", "how to pay"],
      conversation: [
        { role: "user", content: "How can I make a payment?" },
        { role: "bot", content: "We accept bank transfers, UPI, PayPal, and credit cards." }
      ]
    },
    {
      keywords: ["support", "help", "customer care"],
      conversation: [
        { role: "user", content: "Do you provide support after project delivery?" },
        { role: "bot", content: "Yes, we offer post-delivery maintenance and ongoing technical support." }
      ]
    },
    {
      keywords: ["contact", "get in touch", "email"],
      conversation: [
        { role: "user", content: "How can I contact you?" },
        { role: "bot", content: "You can email us at ashvinz@zohomail.in or call +91 7538886833." }
      ]
    },
    {
      keywords: ["working hours", "timing", "availability"],
      conversation: [
        { role: "user", content: "What are your working hours?" },
        { role: "bot", content: "We are available Monday to Saturday, 9 AM to 6 PM IST." }
      ]
    },
    {
      keywords: ["job openings", "career", "hiring"],
      conversation: [
        { role: "user", content: "Are you hiring?" },
        { role: "bot", content: "Yes, check our careers page for open positions." }
      ]
    },
    {
      keywords: ["team", "staff", "employees"],
      conversation: [
        { role: "user", content: "How big is your team?" },
        { role: "bot", content: "We have a growing team of talented developers, designers, and analysts." }
      ]
    },
    {
      keywords: ["thank you", "thanks", "thx"],
      conversation: [
        { role: "user", content: "Thanks!" },
        { role: "bot", content: "You’re welcome! 😊" }
      ]
    },
    {
      keywords: ["hello", "hi", "hey"],
      conversation: [
        { role: "user", content: "Hello!" },
        { role: "bot", content: "Hi there! How can I help you today?" }
      ]
    },
    {
      keywords: ["bye", "goodbye", "see you"],
      conversation: [
        { role: "user", content: "Bye!" },
        { role: "bot", content: "Goodbye! Have a great day ahead." }
      ]
    }
  ];

  const getAIResponse = (userMessage: string) => {
    const message = userMessage.toLowerCase();
    for (let qa of qaList) {
      if (qa.keywords.some((kw) => message.includes(kw))) {
        const botReply = qa.conversation.find((c) => c.role === "bot");
        return botReply ? botReply.content : "I'm not sure how to answer that.";
      }
    }
    return "Thank you for your query! Please share more details so I can assist you better.";
  };

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: "user",
        message: inputMessage
      };
      setMessages([...messages, newMessage]);
      const currentInput = inputMessage;
      setInputMessage("");

      setTimeout(() => {
        const botResponse = {
          id: messages.length + 2,
          type: "bot",
          message: getAIResponse(currentInput)
        };
        setMessages((prev) => [...prev, botResponse]);
      }, 500);
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          variant="ai"
          size="lg"
          className="rounded-full w-16 h-16 shadow-glow"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 sm:w-96">
      <Card className="bg-gradient-card border-border/50 shadow-elegant">
        <CardHeader className="flex flex-row items-center justify-between p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <CardTitle className="text-lg">AI Consultant</CardTitle>
          </div>
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
            <Minimize2 className="w-4 h-4" />
          </Button>
        </CardHeader>

        <CardContent className="p-0">
          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm ${
                    msg.type === "user"
                      ? "bg-gradient-primary text-white"
                      : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {msg.message}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-border/50">
            <div className="flex space-x-2">
              <Input
                placeholder="Ask about our services..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} variant="ai" size="icon">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ChatBot;
