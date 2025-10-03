import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Target, Lightbulb, Wrench, Zap, TrendingUp } from "lucide-react";

const projectDetails = {
  "heart-disease-prediction": {
    title: "Predicting Heart Disease with AI: A Logistic Regression Approach",
    overview: "Developed a machine learning model to predict the likelihood of heart disease based on patient health metrics such as age, cholesterol level, and blood pressure.",
    problem: "Heart disease is one of the leading causes of death worldwide. Early detection and prediction can save lives by enabling timely intervention and treatment.",
    solution: "Implemented a Logistic Regression algorithm in Python, performing comprehensive data cleaning, feature engineering, and model training on a standard medical dataset to predict heart disease risk.",
    tech: ["Python", "Logistic Regression", "Scikit-learn", "Machine Learning", "Pandas", "NumPy"],
    features: [
      "Patient health metrics analysis including age, cholesterol, and blood pressure",
      "Data cleaning and preprocessing pipelines",
      "Feature engineering to improve model accuracy",
      "Logistic Regression model training and evaluation",
      "Prediction of heart disease likelihood with confidence scores"
    ],
    challenges: "Managing missing data, handling class imbalance, and optimizing model parameters for best accuracy while preventing overfitting.",
    impact: "Provides a tool for early heart disease detection, potentially enabling healthcare providers to identify at-risk patients and recommend preventive measures."
  },
  "mental-wellness-monitoring": {
    title: "AI-Based Mental Wellness Monitoring System",
    overview: "Designed and built a prototype system that analyzes text-based user inputs to provide real-time mental wellness indicators using advanced NLP techniques.",
    problem: "Mental health issues are often undetected until they become severe. There's a need for accessible, real-time tools that can monitor mental wellness and provide early intervention support.",
    solution: "Utilized Natural Language Processing (NLP) techniques for sentiment analysis to assess emotional tone and identify potential markers of stress or anxiety from text inputs.",
    tech: ["Python", "NLP", "Sentiment Analysis", "Text-to-Speech", "Machine Learning", "TensorFlow"],
    features: [
      "Real-time text analysis for mental wellness indicators",
      "Sentiment analysis to assess emotional tone",
      "Detection of stress and anxiety markers",
      "Personalized coping strategies and resource recommendations",
      "Audio-based feedback using Text-to-Speech technology",
      "Proactive mental health support system"
    ],
    challenges: "Ensuring accuracy in sentiment detection across diverse writing styles, maintaining user privacy, and providing appropriate responses without replacing professional mental health care.",
    impact: "Offers users a proactive tool for mental health monitoring, providing early warnings and personalized support resources to help manage stress and anxiety."
  },
  "spatial-navigation-wearables": {
    title: "Spatial Navigation Wearables",
    overview: "Developed a mobile application prototype designed to assist visually impaired individuals using the built-in sensors of a smartphone.",
    problem: "Visually impaired individuals face significant challenges in navigating unfamiliar environments safely and independently, often relying on traditional aids like white canes or guide dogs.",
    solution: "Implemented a real-time obstacle detection system by processing the phone's camera feed with computer vision algorithms (OpenCV) to identify potential hazards and deliver audio-based directional alerts.",
    tech: ["Computer Vision", "OpenCV", "Python", "Text-to-Speech Engine", "Mobile Development", "Real-time Processing"],
    features: [
      "Real-time obstacle detection using smartphone camera",
      "Computer vision algorithms for hazard identification",
      "Intuitive audio-based feedback system",
      "Text-to-Speech engine for clear directional alerts",
      "Utilizes built-in smartphone sensors",
      "Portable and accessible navigation aid"
    ],
    challenges: "Achieving real-time processing on mobile devices, ensuring accurate obstacle detection in various lighting conditions, and creating an intuitive audio interface for users.",
    impact: "Provides visually impaired individuals with an affordable, accessible navigation tool that enhances their independence and safety in daily life."
  },
  "project-anya": {
    title: "Project Anya - Sustainable Fashion Initiative",
    overview: "An SDG 12 initiative focused on responsible consumption and production in the fashion industry through innovative waste recycling.",
    problem: "The fashion industry generates massive amounts of textile waste, with paper and denim materials often ending up in landfills. There's an urgent need for sustainable alternatives that promote circular economy principles.",
    solution: "Developed an innovative process to recycle waste paper and denim materials into eco-friendly labels and price tags for the fashion industry, creating a sustainable supply chain solution.",
    tech: ["Sustainable Design", "Circular Economy", "Waste Management", "Material Science"],
    features: [
      "Waste paper and denim recycling process",
      "Production of eco-friendly labels and price tags",
      "Alignment with SDG 12 (Responsible Consumption and Production)",
      "Circular economy model for fashion industry",
      "Reduction of textile waste in landfills",
      "Cost-effective sustainable alternative"
    ],
    challenges: "Developing a scalable recycling process, ensuring product durability and quality, and convincing fashion brands to adopt sustainable alternatives.",
    impact: "Promotes circular economy principles in the fashion industry, significantly reduces textile waste, and provides fashion brands with sustainable, eco-friendly product labeling options that align with environmental goals."
  },
  "coffee-harvester": {
    title: "Portable Coffee Harvester",
    overview: "An innovative mechanical solution designed to assist small-scale coffee farmers with efficient and ergonomic harvesting.",
    problem: "Small-scale coffee farmers often rely on manual harvesting methods that are time-consuming, physically demanding, and inefficient, limiting their productivity and income.",
    solution: "Designed a portable, cost-effective mechanical harvester with a focus on ergonomic design that improves harvesting efficiency while remaining affordable for small-scale farmers.",
    tech: ["Mechanical Engineering", "Ergonomic Design", "Agricultural Technology", "Product Design"],
    features: [
      "Portable and lightweight design",
      "Ergonomic interface for reduced physical strain",
      "Cost-effective manufacturing for small-scale farmers",
      "Improved harvesting speed and efficiency",
      "Easy to maintain and repair",
      "Adaptable to various coffee plant sizes"
    ],
    challenges: "Balancing cost-effectiveness with functionality, ensuring durability in field conditions, and creating a design that works across different coffee varieties and farm sizes.",
    impact: "Improves harvesting efficiency for local coffee farmers, reduces physical strain and labor time, and increases productivity and income for small-scale agricultural operations."
  }
};

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const project = id ? projectDetails[id as keyof typeof projectDetails] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Button onClick={() => navigate("/")}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <Button 
            variant="ghost" 
            onClick={() => navigate("/")}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </nav>

      {/* Project Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-12 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{project.title}</h1>
            <p className="text-xl text-foreground/80 mb-6">{project.overview}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((tech, i) => (
                <Badge key={i} variant="secondary" className="text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          {/* Problem Statement */}
          <Card className="gradient-card border-0 shadow-soft mb-8 animate-scale-in">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Problem Statement</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{project.problem}</p>
            </CardContent>
          </Card>

          {/* Solution */}
          <Card className="gradient-card border-0 shadow-soft mb-8 animate-scale-in" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Solution</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{project.solution}</p>
            </CardContent>
          </Card>

          {/* Key Features */}
          <Card className="gradient-card border-0 shadow-soft mb-8 animate-scale-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Zap className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Key Features</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Technical Challenges */}
          <Card className="gradient-card border-0 shadow-soft mb-8 animate-scale-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Technical Challenges</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{project.challenges}</p>
            </CardContent>
          </Card>

          {/* Impact */}
          <Card className="gradient-card border-0 shadow-soft mb-8 animate-scale-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-accent" />
                </div>
                <CardTitle className="text-2xl">Impact & Results</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 leading-relaxed">{project.impact}</p>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center pt-8">
            <Button 
              size="lg"
              onClick={() => navigate("/#projects")}
              className="text-lg px-8"
            >
              View More Projects
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
