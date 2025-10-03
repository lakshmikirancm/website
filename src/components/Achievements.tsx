import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Award, Trophy, FileText, Users, Sparkles } from "lucide-react";

const achievements = [
  {
    category: "Patents & Publications",
    icon: FileText,
    items: [
      {
        title: "Predicting Child Mental Stress Using AI",
        description: "Design Grant Patent filed for innovative AI-based mental health prediction system",
        status: "Application No: 202341016400A"
      },
      {
        title: "Sentiment Analysis in Mental Health",
        description: "Comprehensive review with case study on multimodal mobile app",
        status: "IJIRSET Vol 14, Issue 5, May 2025"
      },
      {
        title: "Friction Stir Welding Benefits Technique",
        description: "Research on welding techniques of dissimilar metals",
        status: "IJRASET63184"
      }
    ]
  },
  {
    category: "Leadership & Achievements",
    icon: Users,
    items: [
      {
        title: "Student President, Institution's Innovation Council (IIC)",
        description: "Led a student body of over 500 members to foster campus-wide culture of innovation and entrepreneurship through workshops, events, and mentorship programs at PES",
        status: "PES College"
      },
      {
        title: "Organizer, Hacksprint 4.0 & 5.0",
        description: "Co-organized prestigious national-level hackathon, managing event logistics, corporate sponsorship, and participant experience for hundreds of developers",
        status: "National Event"
      },
      {
        title: "Lead Organizer, 19th ISTE State Student Convention",
        description: "Headed planning and execution of major state-level technical convention, coordinating multiple teams",
        status: "State Level"
      }
    ]
  },
  {
    category: "Recognition & Excellence",
    icon: Trophy,
    items: [
      {
        title: "Research Excellence",
        description: "Recognition for outstanding computational research contribution and advanced algorithmic development",
        status: "IISc"
      },
      {
        title: "Workshop Facilitator",
        description: "Conducted workshops on embedded systems, IoT development, and machine learning for students across multiple universities",
        status: "Multiple Universities"
      },
      {
        title: "SDG Impact Initiative",
        description: "Led Project Anya focusing on sustainable fashion and circular economy aligned with SDG 12",
        status: "Sustainability"
      }
    ]
  },
  {
    category: "Competition Achievements",
    icon: Sparkles,
    items: [
      {
        title: "Two-time Finalist, MANTHAN Business Plan Competition",
        description: "Achieved Top 32 (2023) and Top 29 (2024) rankings in consecutive years in FKCCI's prestigious competition",
        status: "2023 & 2024"
      },
      {
        title: "Top 10 Finalist, Code-Breaker Challenge 1.0",
        description: "Secured top position demonstrating strong problem-solving and algorithmic skills",
        status: "Global Academy of Technology"
      },
      {
        title: "Top 15 Finalist, Anveshana 2023",
        description: "Recognized for innovative waste management idea with significant social and environmental impact",
        status: "2023"
      }
    ]
  }
];

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 gradient-subtle">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center animate-fade-in">
          Achievements & Recognition
        </h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          Patents, publications, leadership roles, and contributions to the tech and research community
        </p>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <Card 
                key={index}
                className="gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth animate-scale-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{achievement.category}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {achievement.items.map((item, i) => (
                      <div key={i} className="border-l-2 border-primary/30 pl-4">
                        <h4 className="font-semibold text-foreground mb-1">
                          {item.title}
                        </h4>
                        <p className="text-sm text-foreground/70 mb-2">
                          {item.description}
                        </p>
                        <Badge variant="secondary" className="text-xs">
                          {item.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
