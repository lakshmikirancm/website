const About = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-center animate-fade-in">
            About Me
          </h2>
          
          <div className="gradient-card rounded-2xl p-8 md:p-12 shadow-medium animate-scale-in">
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              I'm a dedicated MSc Computer Science student at University College Dublin with strong software development 
              expertise and a passion for building innovative, user-focused applications.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90 mb-6">
              My background spans full-stack development, embedded systems, and IoT solutions. I excel at translating 
              complex requirements into elegant, scalable software solutions. With experience leading technical teams 
              and working in agile environments, I bring both strong technical skills and collaborative leadership.
            </p>
            
            <p className="text-lg leading-relaxed text-foreground/90">
              I'm passionate about leveraging technology to create meaningful impact, from developing wearable devices 
              to building sustainable solutions that address real-world challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
