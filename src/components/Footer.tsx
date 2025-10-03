import { Mail, Linkedin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/80">
            © {currentYear} Lakshmi Kiran C. M. All rights reserved.
          </p>
          
          <div className="flex gap-6">
            <a 
              href="mailto:lakshmikirancm@gmail.com"
              className="text-background/80 hover:text-background transition-smooth"
              aria-label="Email"
            >
              <Mail className="h-5 w-5" />
            </a>
            <a 
              href="https://www.linkedin.com/in/lakshmikirancm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-background/80 hover:text-background transition-smooth"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
