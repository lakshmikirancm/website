import { Button } from "@/components/ui/button";
import { Mail, Linkedin, MapPin, Phone } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 gradient-subtle">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center animate-fade-in">
          Get In Touch
        </h2>
        
        <div className="max-w-2xl mx-auto">
          <div className="gradient-card rounded-2xl p-8 md:p-12 shadow-medium animate-scale-in text-center">
            <p className="text-lg text-foreground/80 mb-8">
              I'm always open to discussing new opportunities, collaborations, or innovative projects. 
              Feel free to reach out!
            </p>
            
            <div className="space-y-4 mb-8">
              <a 
                href="mailto:lakshmikirancm@gmail.com"
                className="flex items-center justify-center gap-3 text-foreground hover:text-primary transition-smooth"
              >
                <Mail className="w-5 h-5" />
                <span>lakshmikirancm@gmail.com</span>
              </a>
              
              <a 
                href="tel:+353894312651"
                className="flex items-center justify-center gap-3 text-foreground hover:text-primary transition-smooth"
              >
                <Phone className="w-5 h-5" />
                <span>+353 894312651</span>
              </a>
              
              <div className="flex items-center justify-center gap-3 text-foreground">
                <MapPin className="w-5 h-5" />
                <span>Dublin, Ireland</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-primary hover:bg-primary/90"
                asChild
              >
                <a href="mailto:lakshmikirancm@gmail.com">
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </a>
              </Button>
              
              <Button 
                size="lg"
                variant="outline"
                asChild
              >
                <a 
                  href="https://www.linkedin.com/in/lakshmikirancm"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="mr-2 h-5 w-5" />
                  LinkedIn
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
