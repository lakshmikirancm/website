import { GraduationCap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const education = [
  {
    degree: "M.Sc. Computer Science (Negotiated Learning)",
    institution: "University College Dublin",
    period: "2025 - Present",
    location: "Dublin, Ireland",
    coursework: ["Data Science Using Python", "Big Data Programming", "Deep Learning", "Cloud Computing"]
  },
  {
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "PES College of Engineering",
    period: "2021 - 2025",
    location: "Bengaluru, India",
    grade: "CGPA: 8.28/10",
    coursework: ["Machine Learning", "Artificial Intelligence", "Data Analytics", "Cyber Security"]
  },
  {
    degree: "Pre University",
    institution: "Sadhana PU College",
    period: "2019 - 2021",
    location: "India",
    grade: "Percentage: 85.83%",
    coursework: []
  }
];

const Education = () => {
  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center animate-fade-in">
          Education
        </h2>
        
        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <Card 
              key={index}
              className="gradient-card border-0 shadow-soft hover:shadow-medium transition-smooth animate-fade-in-left"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2">{edu.degree}</CardTitle>
                    <p className="text-lg font-semibold text-primary">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground">{edu.location}</p>
                    <p className="text-sm text-muted-foreground mt-1">{edu.period}</p>
                    {edu.grade && (
                      <p className="text-sm font-medium text-foreground mt-2">{edu.grade}</p>
                    )}
                  </div>
                </div>
              </CardHeader>
              
              {edu.coursework.length > 0 && (
                <CardContent>
                  <p className="text-sm font-medium text-foreground/70 mb-3">Relevant Coursework:</p>
                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course, i) => (
                      <Badge key={i} variant="secondary" className="text-xs">
                        {course}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
