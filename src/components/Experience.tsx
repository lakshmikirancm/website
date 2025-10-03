import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Research Intern",
    company: "Indian Institute of Science (IISc)",
    location: "Bengaluru, India",
    period: "Nov 2024 - Jun 2025",
    description: [
      "Contributing to advanced research projects focusing on computational analysis and algorithmic development",
      "Analyzing complex datasets to extract meaningful patterns and support theoretical models",
      "Collaborating with senior researchers to prepare findings for academic publications"
    ]
  },
  {
    title: "Research Analyst - Data Science",
    company: "Zakti Innovation Labs",
    location: "Bengaluru, India",
    period: "Mar 2023 - Aug 2024",
    description: [
      "Developed and deployed machine learning models to analyze user behaviour and enhance product features",
      "Engineered data pipelines for cleaning and preprocessing raw data into actionable insights",
      "Created interactive dashboards to communicate key metrics and research findings to stakeholders"
    ]
  },
  {
    title: "AI and Data Analytics Intern",
    company: "DLithe Consultancy Services Pvt. Ltd.",
    location: "Bengaluru, India",
    period: "Jun 2024 - Jul 2024",
    description: [
      "Utilized Python libraries including Pandas, NumPy, and Scikit-learn for data manipulation and predictive modeling",
      "Assisted in developing AI-driven solutions for client projects, focusing on data processing and model implementation"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 gradient-subtle">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center animate-fade-in">
          Experience
        </h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-primary/20"></div>
            
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className="relative mb-12 animate-fade-in-left"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start gap-6">
                  <div className="hidden md:flex items-center justify-center w-16 h-16 rounded-full bg-primary shadow-glow flex-shrink-0">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1 gradient-card rounded-xl p-6 md:p-8 shadow-soft hover:shadow-medium transition-smooth ml-6 md:ml-0">
                    <div className="md:hidden absolute left-0 top-8 w-3 h-3 rounded-full bg-primary"></div>
                    
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-foreground mb-2">{exp.title}</h3>
                      <p className="text-lg font-semibold text-primary">{exp.company}</p>
                      <p className="text-sm text-muted-foreground">{exp.location}</p>
                      <p className="text-sm text-muted-foreground mt-1">{exp.period}</p>
                    </div>
                    
                    <ul className="space-y-2">
                      {exp.description.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-foreground/80">
                          <span className="text-primary mt-1.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
