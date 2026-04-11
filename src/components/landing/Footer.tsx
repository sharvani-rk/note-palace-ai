import { Brain } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border bg-muted/30 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-hero-gradient flex items-center justify-center">
              <Brain className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg text-foreground">UniNote AI</span>
          </div>

          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">Features</a>
            <a href="#modules" className="hover:text-foreground transition-colors">Modules</a>
            <a href="#templates" className="hover:text-foreground transition-colors">Templates</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
          </div>

          <p className="text-sm text-muted-foreground">
            © 2026 UniNote AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
