import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Navigation, Watch, Network, Recycle, Coffee } from "lucide-react";
import { useNavigate } from "react-router-dom";

const technicalProjects = [
  {
    id: "heart-disease-prediction",
    title: "Predicting Heart Disease with AI: A Logistic Regression Approach",
    description: "Machine learning model to predict the likelihood of heart disease based on patient health metrics such as age, cholesterol level, and blood pressure.",
    tech: ["Python", "Logistic Regression", "Scikit-learn", "Machine Learning"],
    icon: Navigation
  },
  {
    id: "mental-wellness-monitoring",
    title: "AI-Based Mental Wellness Monitoring System",
    description: "Prototype system that analyzes text-based user inputs to provide real-time mental wellness indicators using NLP and sentiment analysis.",
    tech: ["Python", "NLP", "Sentiment Analysis", "Text-to-Speech"],
    icon: Watch
  },
  {
    id: "spatial-navigation-wearables",
    title: "Spatial Navigation Wearables",
    description: "Mobile application prototype designed to assist visually impaired individuals using smartphone sensors and real-time obstacle detection.",
    tech: ["Computer Vision", "OpenCV", "TTS Engine", "Mobile Development"],
    icon: Network
  }
];

const nonTechnicalProjects = [
  {
    id: "project-anya",
    title: "Project Anya - Sustainable Fashion",
    description: "SDG 12 initiative focused on responsible consumption and production. Recycled waste paper and denim materials to create eco-friendly labels and price tags for the fashion industry.",
    impact: "Promoted circular economy and reduced textile waste"
  },
  {
    id: "coffee-harvester",
    title: "Portable Coffee Harvester",
    description: "Innovative mechanical solution designed to assist small-scale coffee farmers with efficient harvesting. Focused on ergonomic design and cost-effectiveness.",
    impact: "Improved harvesting efficiency for local farmers"
  }
];

const Projects = () => {
  const navigate = useNavigate();

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center animate-fade-in">
          Projects
        </h2>
        <p className="text-center text-foreground/70 mb-12 max-w-2xl mx-auto">
          A collection of technical innovations and sustainable solutions
        </p>
        
        {/* Technical Projects */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold mb-8 text-center">Technical Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {technicalProjects.map((project, index) => {
              const Icon = project.icon;
              return (
                <Card 
                  key={index}
                  className="gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth animate-scale-in group"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-smooth">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                    <CardDescription className="text-foreground/70">
                      {project.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button 
                      className="w-full" 
                      onClick={() => navigate(`/projects/${project.id}`)}
                    >
                      View Details
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Non-Technical Projects */}
        <div>
          <h3 className="text-3xl font-bold mb-8 text-center">Impact & Innovation Projects</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {nonTechnicalProjects.map((project, index) => (
              <Card 
                key={index}
                className="gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth animate-scale-in group"
                style={{ animationDelay: `${(index + 3) * 0.1}s` }}
              >
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-smooth">
                    {index === 0 ? <Recycle className="w-6 h-6 text-accent" /> : <Coffee className="w-6 h-6 text-accent" />}
                  </div>
                  <CardTitle className="text-xl mb-2">{project.title}</CardTitle>
                  <CardDescription className="text-foreground/70 mb-3">
                    {project.description}
                  </CardDescription>
                  <div className="flex items-center gap-2 text-sm mb-4">
                    <Badge variant="outline" className="text-accent border-accent/50">
                      Impact: {project.impact}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full" 
                    onClick={() => navigate(`/projects/${project.id}`)}
                  >
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
